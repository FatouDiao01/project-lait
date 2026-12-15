pipeline {
    agent any
 
    environment {
        PATH = "C:\\Users\\bmd\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin;C:\\ProgramData\\chocolatey\\bin;C:\\Windows\\System32;${env.PATH}"
        KUBECONFIG = "C:\\Users\\bmd\\.kube\\config"
    }
 
    stages {
        stage('1. Recuperer le code') {
            steps { checkout scm }
        }

        stage('2. Construire l image') {
            steps { bat 'docker build -t mon-app:latest .' }
        }
        stage('DEBUG - Vérifier dist dans l image') {
            steps {
                 bat '''
                 set DOCKER_BUILDKIT=1
                 docker build -t mon-app:latest .
                     '''
                  }
}
        stage('3. Scanner les vulnerabilites') {
            steps {
                bat 'docker run --rm -v //var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image --severity HIGH,CRITICAL mon-app:latest'
            }
        }

        stage('4. Charger l image dans minikube') {
            steps { bat 'minikube image load mon-app:latest' }
        }

       stage('5. Deployer sur Kubernetes') {
    steps {
        bat 'kubectl apply -f KS8/app.yaml'
        bat 'kubectl rollout restart deployment/mon-app'
        bat 'kubectl rollout status deployment/mon-app --timeout=120s'
    }
}
    }
}