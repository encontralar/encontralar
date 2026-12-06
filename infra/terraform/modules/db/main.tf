# Módulo de banco de dados - placeholder
variable "db_name" {
  type = string
}

resource "aws_db_instance" "encontralar_db" {
  identifier       = var.db_name
  engine           = "postgres"
  engine_version   = "15.4"
  instance_class   = "db.t3.micro"
  allocated_storage = 20
  username         = "encontralar"
  password         = var.db_password
  skip_final_snapshot = true
}
