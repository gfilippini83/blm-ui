# Production values. Auto-loaded by Terraform. No secrets in this file:
# put budget_alert_emails in secrets.auto.tfvars (gitignored).

account_id  = "022835431222"
region      = "us-east-1"
environment = "prod"
domain_name = "bluelakemanagement.com"
price_class = "PriceClass_100"

# The registration has been transferred into this account (see infrastructure/README.md).
# Set false if the domain is registered elsewhere and delegate to `terraform output name_servers`.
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
# TODO: once github.com/gfilippini83/blm-ui exists, set github_repository_id
# (GET /repos/gfilippini83/blm-ui -> id). Until then the roles trust the classic
# name-based subject, which a new repo does not present.
github_owner_id           = "38674373"
github_repository_id      = ""
github_deploy_environment = "prod"
github_infra_environment  = "prod-infra"

state_bucket = "blm-tfstate-022835431222"

budget_limit_usd = 5
