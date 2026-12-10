# Infrastructure

```
infrastructure/
└── prod/                     the only environment; values in terraform.tfvars
```

The root composes shared modules from
[`gfilippini83/terraform-modules`](https://github.com/gfilippini83/terraform-modules),
pinned by tag (`?ref=v1.0.0`). It is the same stack as `personal-site-ui`:

| Module | Used for |
|---|---|
| `route53-zone` | zone, CAA, apex MX/SPF/DMARC (ImprovMX), registration NS delegation |
| `ses-domain-identity` | SES domain identity, DKIM CNAMEs, custom MAIL FROM records |
| `acm-certificate` | DNS-validated cert for the apex and `www` |
| `s3-static-bucket` | private origin bucket |
| `cloudfront-static-site` | OAC, viewer-request function, release KeyValueStore, distribution, alias records |
| `github-oidc-provider` / `github-oidc-role` | keyless GitHub Actions roles for plan / apply / deploy |
| `budget-alert` | monthly cost budget |

To upgrade, bump every `?ref=` in `prod/*.tf` together, then `terraform init -upgrade` and plan.

Everything runs in account `022835431222` (`Workloads` OU), region `us-east-1`.
The provider refuses to run against any other account.

## Prerequisites

```bash
brew tap hashicorp/tap && brew install hashicorp/tap/terraform   # >= 1.10
```

Add an SSO profile for the account to `~/.aws/config` (copy your existing
`fff-prod` profile and change the account ID and name):

```ini
[profile blm-prod]
sso_session    = <your sso session>
sso_account_id = 022835431222
sso_role_name  = AdministratorAccess
region         = us-east-1
```

```bash
aws sso login --profile blm-prod
export AWS_PROFILE=blm-prod
aws sts get-caller-identity   # Account should be 022835431222
```

`terraform init` clones the modules over HTTPS. If `terraform-modules` is
private, see its README for local and CI access.

## One-time setup

### 1. Terraform state bucket

```bash
B=blm-tfstate-022835431222
aws s3api create-bucket --bucket $B --region us-east-1
aws s3api put-bucket-versioning --bucket $B --versioning-configuration Status=Enabled
aws s3api put-public-access-block --bucket $B --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true
```

### 2. Domain registration

`blulakemgmt.com` is registered with Route 53 **in this account**, so
`manage_registered_domain_ns = true` lets Terraform point the registration at
the zone it creates. No transfer is needed.

Wait until the registration has finished:

```bash
aws route53domains list-operations --region us-east-1 \
  --query 'Operations[?DomainName==`blulakemgmt.com`].[Type,Status]' --output text
# REGISTER_DOMAIN  SUCCESSFUL
```

Registering creates a hosted zone, and the registration already points at it.
`prod/imports.tf` adopts that zone instead of creating a second one, so nothing has to be
re-delegated. (Use an `import` block, not `terraform import`: the CLI command fails on the
certificate's validation records, whose names aren't known until apply.)

```bash
ZONE=$(aws route53 list-hosted-zones-by-name --dns-name blulakemgmt.com \
  --query 'HostedZones[?Name==`blulakemgmt.com.`].Id' --output text | cut -d/ -f3)
terraform -chdir=infrastructure/prod init
terraform -chdir=infrastructure/prod plan   # prod/imports.tf adopts "$ZONE"
```

With the zone imported and already delegated, the first apply can be a single
`terraform apply`; the staged apply below is only needed when Terraform creates a new zone.

## First apply (staged)

```bash
cd infrastructure/prod
cp secrets.auto.tfvars.example secrets.auto.tfvars   # optional: budget alert email
terraform init

# a) Create the zone and point the registration's name servers at it.
terraform apply -target=module.dns

# b) Wait for delegation (minutes, occasionally hours):
dig NS blulakemgmt.com +short   # should list the 4 awsdns servers from `terraform output name_servers`

# c) Everything else. ACM validation completes once (b) is true.
terraform apply
```

Then publish the first release: `../../scripts/deploy.sh publish`.

## Email (ImprovMX in, SES out)

Terraform publishes the DNS; the two services need a few clicks.

**Receiving (ImprovMX)**

1. Add `blulakemgmt.com` at [improvmx.com](https://improvmx.com) and
   create aliases (e.g. `hello@` and a catch-all `*`) that forward to your inbox.
2. ImprovMX checks the MX and SPF records Terraform created; it turns green once
   DNS has propagated.

**Sending (SES)**

1. SES verifies the domain on its own once the DKIM CNAMEs resolve
   (SES console → Identities → `blulakemgmt.com` → *Verified*).
2. New accounts are in the SES **sandbox** (verified recipients only, 200/day).
   Request production access: SES console → Account dashboard → *Request production access*.
3. SMTP credentials (kept out of Terraform so no secret lands in state):
   SES console → SMTP settings → *Create SMTP credentials*. Store them in your
   password manager.
4. Gmail → Settings → Accounts → *Send mail as* → add `hello@blulakemgmt.com`,
   SMTP server `terraform output ses_smtp_endpoint`, port 587, TLS, with the SMTP
   credentials. Gmail's confirmation email arrives through ImprovMX.
5. Send a test to a Gmail address and check *Show original*: SPF, DKIM and DMARC
   should all pass. Then set `dmarc_policy = "reject"` in `terraform.tfvars`.

## CI/CD

After the first local apply has created the OIDC roles:

1. Create `github.com/gfilippini83/blm-ui` and push this repo.
2. Look up the repository ID (`curl -s https://api.github.com/repos/gfilippini83/blm-ui | jq .id`,
   or with auth if private), set `github_repository_id` in `terraform.tfvars`, and apply.
   Until then the roles trust the classic subject and Terraform shows a warning.
3. Settings → Environments: create `prod` and `prod-infra` and limit both to `main`.
   On `prod-infra`, add yourself as a required reviewer.
4. Settings → Variables: `BUDGET_ALERT_EMAILS` = `["you@example.com"]` (same value as `secrets.auto.tfvars`).
5. If `terraform-modules` is private, add the `TERRAFORM_MODULES_TOKEN` secret and
   the `insteadOf` step described in that repo's README to both Terraform workflows.

| Workflow | When |
|---|---|
| Terraform plan | push to any non-`main` branch touching `infrastructure/**`, or PR opened; comments the plan on the open PR |
| Terraform apply | push to `main` touching `infrastructure/**`: plan, then apply that plan (in `prod-infra`) |
| Deploy site | push to `main` touching the app; run manually with `release` to roll back |

## Day-to-day

```bash
terraform -chdir=infrastructure/prod plan
./scripts/deploy.sh publish          # build + upload + go live (release id = git sha)
./scripts/deploy.sh list             # releases; * marks the live one
./scripts/deploy.sh activate <id>    # roll back / forward
```
