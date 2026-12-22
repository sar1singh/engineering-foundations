variable "region" {
  description = "AWS region for bootstrap resources."
  type        = string
  default     = "ap-south-1"
}

variable "alert_email" {
  description = "Email recipient for budget and cost-anomaly alerts."
  type        = string
}

variable "github_repo" {
  description = "GitHub repository allowed to assume the Terraform CI roles (owner/repo format)."
  type        = string
  default     = "sar1singh/engineering-foundations"
}
