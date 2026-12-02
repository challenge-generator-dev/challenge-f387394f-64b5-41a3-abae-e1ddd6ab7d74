terraform {
  required_version = ">= 1.0"
}

variable "db_name" {
  description = "Name of the database"
  type        = string
  default     = "inventory_db"
}

variable "master_username" {
  description = "Master username for RDS"
  type        = string
  default     = "admin"
}

variable "master_password" {
  description = "Master password for RDS"
  type        = string
  sensitive   = true
}

variable "instance_class" {
  description = "RDS instance class"
  type        = string
  default     = "db.t3.micro"
}

variable "engine_version_mysql" {
  description = "MySQL engine version"
  type        = string
  default     = "8.0.35"
}

variable "engine_version_sqlserver" {
  description = "SQL Server engine version"
  type        = string
  default     = "15.00.4345"
}

variable "allocated_storage" {
  description = "Allocated storage in GB"
  type        = number
  default     = 20
}

variable "vpc_security_group_ids" {
  description = "VPC security group IDs"
  type        = list(string)
  default     = []
}

variable "subnet_ids" {
  description = "Subnet IDs for RDS subnet group"
  type        = list(string)
  default     = []
}

# TODO(reto): implementa este bloque
# resource "aws_rds_cluster" "mysql" {
# }

resource "aws_rds_cluster_instance" "mysql_instances" {
  count              = 2
  identifier         = "inventory-mysql-instance-${count.index + 1}"
  cluster_identifier = null # TODO(reto): aws_rds_cluster.mysql.id
  instance_class     = var.instance_class
  engine = null # TODO(reto): aws_rds_cluster.mysql.engine
  engine_version = null # TODO(reto): aws_rds_cluster.mysql.engine_version

  lifecycle {
    create_before_destroy = true
  }
}

# TODO(reto): implementa este bloque
# resource "aws_rds_cluster" "sqlserver" {
# }

resource "aws_rds_cluster_instance" "sqlserver_instances" {
  count              = 2
  identifier         = "inventory-sqlserver-instance-${count.index + 1}"
  cluster_identifier = null # TODO(reto): aws_rds_cluster.sqlserver.id
  instance_class     = var.instance_class
  engine = null # TODO(reto): aws_rds_cluster.sqlserver.engine
  engine_version = null # TODO(reto): aws_rds_cluster.sqlserver.engine_version

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_db_subnet_group" "rds_subnet_group" {
  name       = "inventory-rds-subnet-group"
  subnet_ids = var.subnet_ids

  tags = {
    Name = "Inventory RDS Subnet Group"
  }
}

output "mysql_endpoint" {
  description = "MySQL cluster endpoint"
  value = null # TODO(reto): aws_rds_cluster.mysql.endpoint
  sensitive   = true
}

output "mysql_reader_endpoint" {
  description = "MySQL cluster reader endpoint"
  value = null # TODO(reto): aws_rds_cluster.mysql.reader_endpoint
  sensitive   = true
}

output "sqlserver_endpoint" {
  description = "SQL Server cluster endpoint"
  value = null # TODO(reto): aws_rds_cluster.sqlserver.endpoint
  sensitive   = true
}

output "sqlserver_reader_endpoint" {
  description = "SQL Server cluster reader endpoint"
  value = null # TODO(reto): aws_rds_cluster.sqlserver.reader_endpoint
  sensitive   = true
}