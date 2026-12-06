terraform {
  required_version = ">= 1.6.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Environment name"
  type        = string
  default     = "dev"
}

provider "aws" {
  region = var.aws_region
}

resource "aws_vpc" "encontralar_vpc" {
  cidr_block = "10.0.0.0/16"
  tags = {
    Name = "${var.environment}-encontralar-vpc"
  }
}

resource "aws_subnet" "encontralar_subnet" {
  vpc_id     = aws_vpc.encontralar_vpc.id
  cidr_block = "10.0.1.0/24"
  tags = {
    Name = "${var.environment}-encontralar-subnet"
  }
}
