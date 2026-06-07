variable "resource_group_name" {
  description = "Name of the Azure resource group"
  type        = string
  default     = "rg-campusguard"
}

variable "location" {
  description = "Azure region"
  type        = string
  default     = "Central India"
}

variable "vm_size" {
  description = "Azure VM size"
  type        = string
  default     = "Standard_B1s"
}
