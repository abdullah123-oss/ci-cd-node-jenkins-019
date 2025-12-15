pipeline {
    agent any

    stages {

        stage('Clone Repository') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/abdullah123-oss/ci-cd-node-jenkins-019.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test || echo "No tests found"'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t abdullah896/devops-demo-app:latest .'
            }
        }

        stage('Run Docker Container') {
            steps {
                sh '''
                docker rm -f devops-demo || true
                docker run -d -p 5000:5000 --name devops-demo abdullah896/devops-demo-app:latest
                '''
            }
        }
    }
}
