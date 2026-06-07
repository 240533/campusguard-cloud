#!/bin/bash
set -e

echo "Deploying CampusGuard..."
cd /home/azureuser/campusguard

sudo docker-compose pull
sudo docker-compose up -d --build
sudo docker ps

echo "Deployment complete!"
echo "Dashboard: http://$(curl -s ifconfig.me):3000"
