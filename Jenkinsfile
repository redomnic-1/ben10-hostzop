pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Source code is checked out from GitHub'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t ben10-website .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f ben10-website || true
                    docker run -d --name ben10-website -p 8081:80 ben10-website
                '''
            }
        }
    }
}
