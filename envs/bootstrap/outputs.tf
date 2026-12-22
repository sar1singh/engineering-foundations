output "state_bucket" {
  value = aws_s3_bucket.state.bucket
}

output "state_kms_key_arn" {
  value = aws_kms_key.state.arn
}

output "cloudtrail_bucket" {
  value = aws_s3_bucket.ct_logs.bucket
}

output "cloudtrail_arn" {
  value = aws_cloudtrail.main.arn
}

output "github_oidc_provider_arn" {
  value = aws_iam_openid_connect_provider.github.arn
}

output "ci_role_arns" {
  value = { for k, v in aws_iam_role.ci : k => v.arn }
}
