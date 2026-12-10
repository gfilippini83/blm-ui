# Production values. Auto-loaded by Terraform. No secrets in this file:
# put budget_alert_emails in secrets.auto.tfvars (gitignored).

account_id  = "022835431222"
region      = "us-east-1"
environment = "prod"
domain_name = "blulakemgmt.com"
price_class = "PriceClass_100"

# The domain is registered with Route 53 in this account, so Terraform points the
# registration at its zone. Set false if it is registered elsewhere and delegate to
# `terraform output name_servers` by hand.
manage_registered_domain_ns = true

# Email: ImprovMX receives and forwards; SES sends (e.g. Gmail "Send mail as"
# over SES SMTP). SES records live on mail.<domain> and *._domainkey, so the apex
# SPF only needs ImprovMX. Tighten dmarc_policy to "reject" once mail is flowing cleanly.
mx_records   = ["10 mx1.improvmx.com", "20 mx2.improvmx.com"]
spf_includes = ["spf.improvmx.com"]
dmarc_policy = "none"
enable_ses   = true

# GitHub Actions OIDC roles (plan / apply / deploy). See .github/workflows/.
enable_github_oidc = true
# This account has no GitHub OIDC provider yet; this root creates it.
create_github_oidc_provider = true
github_repo                 = "gfilippini83/blm-ui"
# Repos created after 2026-07-15 get immutable, ID-based OIDC subjects:
#   repo:<owner>@<owner_id>/<repo>@<repo_id>:...
# Pinning the IDs also means a deleted-and-recreated repo with the same name
# can't inherit these roles.
github_owner_id           = "38674373"
github_repository_id      = "1491688833"
github_deploy_environment = "prod"
github_infra_environment  = "prod-infra"

state_bucket = "blm-tfstate-022835431222"

budget_limit_usd = 5
