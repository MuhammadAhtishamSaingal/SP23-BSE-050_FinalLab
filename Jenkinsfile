
pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }

        stage('Deploy on EC2') {
            steps {
                sh '''
                    docker rm -f inventory-api || true
                    docker run -d \
                        --name inventory-api \
                        --restart unless-stopped \
                        -p 3000:3000 \
                        inventory-api
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'curl --fail http://127.0.0.1:3000/health'
            }
        }
    }
}
