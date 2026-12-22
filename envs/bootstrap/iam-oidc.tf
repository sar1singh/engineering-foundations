locals {
  ci_roles = {
    plan          = "sarwanlabs-tf-plan"
    apply-prod    = "sarwanlabs-tf-apply-prod"
    apply-staging = "sarwanlabs-tf-apply-staging"
  }
}

data "aws_iam_policy_document" "github_assume" {
  for_each = local.ci_roles

  statement {
    sid     = "GitHubOIDCAssume"
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringLike"
      variable = "token.actions.githubusercontent.com:sub"
      values = [
        "repo:${var.github_repo}:environment:${each.key == "apply-prod" ? "prod" : each.key == "apply-staging" ? "staging" : "plan"}"
      ]
    }
  }
}

resource "aws_iam_openid_connect_provider" "github" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = ["6938fd4d98bab03faadb97b34396831e3780aea1"]
}

resource "aws_iam_role" "ci" {
  for_each             = local.ci_roles
  name                 = each.value
  max_session_duration = 3600
  assume_role_policy   = data.aws_iam_policy_document.github_assume[each.key].json
}

# Deny account/identity control for every CI role.
data "aws_iam_policy_document" "deny_control" {
  statement {
    sid       = "DenyAccountIdentityAndBilling"
    effect    = "Deny"
    actions   = ["iam:*", "organizations:*", "account:*", "aws-portal:*", "billing:*", "ce:*", "support:*"]
    resources = ["*"]
  }
}

resource "aws_iam_policy" "deny_control" {
  name        = "SarwanLabsDenyAccountIdentityBilling"
  description = "Denies account, identity and billing control for CI roles."
  policy      = data.aws_iam_policy_document.deny_control.json
}

# Plan role: read-only plus state/KMS read.
data "aws_iam_policy_document" "plan_state" {
  statement {
    sid    = "StateRead"
    effect = "Allow"
    actions = [
      "s3:ListBucket",
      "s3:GetBucketLocation",
      "s3:GetObject",
      "s3:GetObjectVersion"
    ]
    resources = [
      aws_s3_bucket.state.arn,
      "${aws_s3_bucket.state.arn}/*"
    ]
  }

  statement {
    sid       = "StateKmsRead"
    effect    = "Allow"
    actions   = ["kms:Decrypt", "kms:DescribeKey"]
    resources = [aws_kms_key.state.arn]
  }
}

# Apply role: workload services plus scoped IAM for sarwanlabs-* roles/policies.
data "aws_iam_policy_document" "apply" {
  statement {
    sid    = "StateWrite"
    effect = "Allow"
    actions = [
      "s3:ListBucket",
      "s3:GetBucketLocation",
      "s3:GetObject",
      "s3:GetObjectVersion",
      "s3:PutObject",
      "s3:DeleteObject"
    ]
    resources = [
      aws_s3_bucket.state.arn,
      "${aws_s3_bucket.state.arn}/*"
    ]
  }

  statement {
    sid       = "StateKmsWrite"
    effect    = "Allow"
    actions   = ["kms:Decrypt", "kms:Encrypt", "kms:GenerateDataKey", "kms:DescribeKey"]
    resources = [aws_kms_key.state.arn]
  }

  statement {
    sid    = "WorkloadServices"
    effect = "Allow"
    actions = [
      "ec2:*",
      "ecs:*",
      "elasticloadbalancing:*",
      "rds:*",
      "lambda:*",
      "apigateway:*",
      "dynamodb:*",
      "sqs:*",
      "sns:*",
      "logs:*",
      "cloudwatch:*",
      "secretsmanager:*",
      "autoscaling:*",
      "cloudfront:*",
      "kms:*"
    ]
    resources = ["*"]
  }

  statement {
    sid    = "IamForSarwanLabsRolesOnly"
    effect = "Allow"
    actions = [
      "iam:CreateRole",
      "iam:DeleteRole",
      "iam:GetRole",
      "iam:UpdateRole",
      "iam:UpdateAssumeRolePolicy",
      "iam:TagRole",
      "iam:UntagRole",
      "iam:ListRolePolicies",
      "iam:ListAttachedRolePolicies",
      "iam:GetRolePolicy",
      "iam:PutRolePolicy",
      "iam:DeleteRolePolicy",
      "iam:AttachRolePolicy",
      "iam:DetachRolePolicy",
      "iam:CreatePolicy",
      "iam:DeletePolicy",
      "iam:GetPolicy",
      "iam:GetPolicyVersion",
      "iam:ListPolicyVersions",
      "iam:CreatePolicyVersion",
      "iam:DeletePolicyVersion",
      "iam:ListPolicies",
      "iam:PassRole"
    ]
    resources = [
      "arn:aws:iam::*:role/sarwanlabs-*",
      "arn:aws:iam::*:policy/sarwanlabs-*"
    ]
  }

  statement {
    sid       = "PassRoleToSarwanLabsRoles"
    effect    = "Allow"
    actions   = ["iam:PassRole"]
    resources = ["arn:aws:iam::*:role/sarwanlabs-*"]
  }
}

resource "aws_iam_role_policy" "plan_state" {
  role   = aws_iam_role.ci["plan"].id
  policy = data.aws_iam_policy_document.plan_state.json
}

resource "aws_iam_role_policy" "apply" {
  role   = aws_iam_role.ci["apply-prod"].id
  policy = data.aws_iam_policy_document.apply.json
}

resource "aws_iam_role_policy" "apply_staging" {
  role   = aws_iam_role.ci["apply-staging"].id
  policy = data.aws_iam_policy_document.apply.json
}

resource "aws_iam_role_policy_attachment" "plan_readonly" {
  role       = aws_iam_role.ci["plan"].name
  policy_arn = "arn:aws:iam::aws:policy/ReadOnlyAccess"
}

resource "aws_iam_role_policy_attachment" "deny" {
  for_each   = local.ci_roles
  role       = aws_iam_role.ci[each.key].name
  policy_arn = aws_iam_policy.deny_control.arn
}
