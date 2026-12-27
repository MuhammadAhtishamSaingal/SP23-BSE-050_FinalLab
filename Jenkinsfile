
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
                sh '''
                    echo "Verifying Inventory API deployment..."

                    for i in $(seq 1 15); do
                        if curl --fail --silent --show-error \
                            http://127.0.0.1:3000/health; then

                            echo ""
                            echo "Application health check passed!"
                            exit 0
                        fi

                        echo "Waiting for application to start..."
                        sleep 2
                    done

                    echo "Application health check failed!"
                    docker logs --tail 30 inventory-api
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo 'Jenkins Pipeline Completed Successfully!'
        }

        failure {
            echo 'Jenkins Pipeline Failed!'
        }
    }
}
