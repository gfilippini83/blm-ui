# Adopt the hosted zone Route 53 created when blulakemgmt.com was registered:
# the registration already points at it, so nothing has to be re-delegated.
# Once applied this block is a no-op; it can be deleted after the first apply.
import {
  to = module.dns.aws_route53_zone.this
  id = "Z03095902JF5RU4OD4J25"
}
