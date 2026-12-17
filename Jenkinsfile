
pipeline {
    agent any

    options {
        timestamps()
    }

    environment {
        PATH = "C:\\Users\\bmd\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin;C:\\ProgramData\\chocolatey\\bin;C:\\Windows\\System32;${env.PATH}"
        KUBECONFIG = "C:\\Users\\bmd\\.kube\\config"
    }

    stages {

        stage('1. Recuperer le code') {
            steps {
                checkout scm
            }
        }

        stage('2. Diagnostic Docker') {
            steps {
                bat 'whoami'
                bat 'where docker'
                bat 'docker context ls'
                bat 'docker version'
                bat 'docker info'
            }
        }

        stage('3. Construire l image') {
            options {
                timeout(time: 20, unit: 'MINUTES')
            }
            steps {
                bat '''
                    set DOCKER_BUILDKIT=1
                    docker build --progress=plain -t mon-app:latest .
                '''
            }
        }

        stage('4. Scanner les vulnerabilites') {
            options {
                timeout(time: 15, unit: 'MINUTES')
            }
            steps {
                bat '''
                    docker run --rm ^
                    -e DOCKER_HOST=tcp://host.docker.internal:2375 ^
                    aquasec/trivy:latest ^
                    image --severity HIGH,CRITICAL mon-app:latest
                '''
            }
        }

        stage('5. Charger l image dans minikube') {
            options {
                timeout(time: 10, unit: 'MINUTES')
            }
            steps {
                bat 'minikube image load mon-app:latest'
            }
        }

        stage('6. Deployer sur Kubernetes') {
            steps {
                bat 'kubectl apply -f KS8/app.yaml'
                bat 'kubectl rollout restart deployment/mon-app'
                bat 'kubectl rollout status deployment/mon-app --timeout=120s'
            }
        }
    }

    post {
        success {
            echo 'Pipeline execute avec succes !'
        }

        failure {
            echo 'Echec du pipeline. Consulte les logs pour identifier le stage concerne.'
        }

        always {
            echo 'Execution du pipeline terminee.'
        }
    }
}
