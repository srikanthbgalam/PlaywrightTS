pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.66.1-noble'
            args '--ipc=host'
        }
    }

    options {
        timestamps()
        timeout(time: 45, unit: 'MINUTES')
        disableConcurrentBuilds()
        buildDiscarder(
            logRotator(
                numToKeepStr: '20',
                artifactNumToKeepStr: '10'
            )
        )
    }

    environment {
        CI = 'true'
        BASE_URL = 'https://www.makemytrip.com/'
        HEADLESS = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci'
            }
        }

        stage('Static Analysis') {
            steps {
                sh 'npm run typecheck'
                sh 'npm run lint'
                sh 'npm run format:check'
            }
        }

        stage('Playwright Tests') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'test-api-url',
                        variable: 'API_BASE_URL'
                    )
                ]) {
                    sh 'npx playwright test --project=chromium'
                }
            }
        }

        stage('Generate Allure Report') {
            steps {
                sh '''
                    if [ -d allure-results ] &&
                       [ "$(find allure-results -type f | wc -l)" -gt 0 ]; then
                        npm run allure:generate
                    fi
                '''
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: '''
                    test-results/**/*,
                    playwright-report/**/*,
                    allure-results/**/*,
                    allure-report/**/*
                ''',
                allowEmptyArchive: true
            )

            junit(
                testResults: 'test-results/**/*.xml',
                allowEmptyResults: true
            )
        }

        success {
            echo 'Playwright automation completed successfully.'
        }

        failure {
            echo 'Playwright automation failed. Check archived artifacts.'
        }

        cleanup {
            cleanWs()
        }
    }
}