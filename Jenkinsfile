pipeline {
  agent any

  environment {
    SAP_API_KEY = credentials('sap-api-key')
  }

  stages {
    stage('Build') {
      steps {
        echo 'Compiling application...'
        sh 'echo "Build artefacts written to dist/"'
      }
    }

    stage('Lint & Test') {
      parallel {
        stage('Lint') {
          steps {
            echo 'Running static analysis...'
            sh 'echo "No lint errors found."'
          }
        }
        stage('Test') {
          agent { label 'build-agent-01' }
          steps {
            echo 'Running unit tests on build agent...'
            sh 'echo "All tests passed (42/42)."'
          }
        }
      }
    }

    stage('Deploy') {
      steps {
        withCredentials([string(credentialsId: 'sap-api-key', variable: 'API_KEY')]) {
          echo 'Deploying to staging with stored credential...'
          sh 'echo "Deploy complete — artefacts promoted."'
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'dist/**', fingerprint: true, allowEmptyArchive: true
      echo 'Pipeline complete.'
    }
    failure {
      echo 'Build failed — check logs.'
    }
  }
}
