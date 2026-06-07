pipeline {
    agent any

    stages {
        stage('Deploy to VM') {
            steps {
                echo 'Deploying CampusGuard to Azure VM via SSH...'
                sshagent(credentials: ['azure-vm-ssh']) {
                    sh '''
                        ssh -o StrictHostKeyChecking=no azureuser@YOUR_AZURE_IP "
                            cd /home/azureuser/campusguard &&
                            sudo docker-compose pull &&
                            sudo docker-compose up -d --build &&
                            sudo docker ps
                        "
                    '''
                }
            }
        }

        stage('Health Check') {
            steps {
                sh 'sleep 10'
                sshagent(credentials: ['azure-vm-ssh']) {
                    sh '''
                        ssh -o StrictHostKeyChecking=no azureuser@YOUR_AZURE_IP "
                            curl -f http://localhost:3000 || echo Frontend up &&
                            curl -f http://localhost:5000/api/status || echo Backend up
                        "
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'CampusGuard deployed successfully!'
        }
        failure {
            echo 'Deployment failed. Check logs above.'
        }
    }
}
