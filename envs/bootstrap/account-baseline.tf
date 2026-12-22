# CloudTrail log bucket. SSE-S3 keeps this stack free of a second KMS key.
resource "aws_s3_bucket" "ct_logs" {
  bucket = "sarwanlabs-cloudtrail-${data.aws_caller_identity.current.account_id}"
}

resource "aws_s3_bucket_ownership_controls" "ct_logs" {
  bucket = aws_s3_bucket.ct_logs.id
  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

resource "aws_s3_bucket_versioning" "ct_logs" {
  bucket = aws_s3_bucket.ct_logs.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "ct_logs" {
  bucket = aws_s3_bucket.ct_logs.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_public_access_block" "ct_logs" {
  bucket                  = aws_s3_bucket.ct_logs.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_policy" "ct_logs" {
  bucket = aws_s3_bucket.ct_logs.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "DenyInsecureTransport"
        Effect    = "Deny"
        Principal = "*"
        Action    = "s3:*"
        Resource = [
          aws_s3_bucket.ct_logs.arn,
          "${aws_s3_bucket.ct_logs.arn}/*"
        ]
        Condition = {
          Bool = { "aws:SecureTransport" = "false" }
        }
      },
      {
        Sid       = "CloudTrailAclCheck"
        Effect    = "Allow"
        Principal = { Service = "cloudtrail.amazonaws.com" }
        Action    = "s3:GetBucketAcl"
        Resource  = aws_s3_bucket.ct_logs.arn
        Condition = {
          StringEquals = {
            "aws:SourceArn" = "arn:aws:cloudtrail:${var.region}:${data.aws_caller_identity.current.account_id}:trail/sarwanlabs-trails"
          }
        }
      },
      {
        Sid       = "CloudTrailWrite"
        Effect    = "Allow"
        Principal = { Service = "cloudtrail.amazonaws.com" }
        Action    = "s3:PutObject"
        Resource  = "${aws_s3_bucket.ct_logs.arn}/AWSLogs/*"
        Condition = {
          StringEquals = {
            "aws:SourceArn" = "arn:aws:cloudtrail:${var.region}:${data.aws_caller_identity.current.account_id}:trail/sarwanlabs-trails"
          }
        }
      }
    ]
  })
}

resource "aws_cloudtrail" "main" {
  name                          = "sarwanlabs-trails"
  s3_bucket_name                = aws_s3_bucket.ct_logs.id
  is_multi_region_trail         = true
  include_global_service_events = true
  enable_log_file_validation    = true

  depends_on = [aws_s3_bucket_policy.ct_logs]

  event_selector {
    read_write_type           = "All"
    include_management_events = true
  }
}

# Monthly budgets: $1 zero-spend tripwire plus $10/$25/$50/$75 checkpoints.
resource "aws_budgets_budget" "monthly" {
  for_each = toset(["1", "10", "25", "50", "75"])

  name         = "sarwanlabs-monthly-${each.value}"
  budget_type  = "COST"
  limit_amount = each.value
  limit_unit   = "USD"
  time_unit    = "MONTHLY"

  notification {
    comparison_operator        = "GREATER_THAN"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.alert_email]
    threshold                  = 100
    threshold_type             = "PERCENTAGE"
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    notification_type          = "FORECASTED"
    subscriber_email_addresses = [var.alert_email]
    threshold                  = 1
    threshold_type             = "ABSOLUTE"
  }
}
