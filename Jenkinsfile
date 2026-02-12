pipeline {
    agent any
    
    environment {
        SERVER_IP = '160.187.167.213'
        DEPLOY_PATH = '/home/ubuntu/sfs-ui'
        GIT_REPO = 'https://git.tech4biz.wiki/Tech4Biz-Services/sfs-ui.git'
        GIT_BRANCH = 'deployment/dev'
        SSH_KEY_CREDENTIALS_ID = 'cloudtopiaa'
        GIT_CREDENTIALS_ID = 'git-cred' // Add your Git credentials ID here
        EMAIL_RECIPIENTS = 'mohammed.yaseen@tech4biz.org'
        PM2_APP_NAME = 'sfs-ui'
        DEPLOY_START_TIME = "${System.currentTimeMillis()}"
    }
    
    stages {
        stage('Initialize') {
            steps {
                script {
                    echo "🚀 Starting SFS-UI Deployment"
                    echo "Server: ${SERVER_IP}"
                    echo "Branch: ${GIT_BRANCH}"
                    echo "Deploy Path: ${DEPLOY_PATH}"
                    
                    // Get Git commit info
                    try {
                        env.GIT_COMMIT_SHORT = sh(
                            script: "git rev-parse --short HEAD",
                            returnStdout: true
                        ).trim()
                        env.GIT_AUTHOR = sh(
                            script: "git log -1 --pretty=format:'%an'",
                            returnStdout: true
                        ).trim()
                        env.GIT_COMMIT_MSG = sh(
                            script: "git log -1 --pretty=format:'%s'",
                            returnStdout: true
                        ).trim()
                    } catch (Exception e) {
                        env.GIT_COMMIT_SHORT = 'N/A'
                        env.GIT_AUTHOR = 'N/A'
                        env.GIT_COMMIT_MSG = 'N/A'
                    }
                }
            }
        }
        
        stage('Fix SSH Host Key') {
            steps {
                script {
                    echo "🔧 Fixing SSH host key issue..."
                    sshagent(credentials: [SSH_KEY_CREDENTIALS_ID]) {
                        sh """
                            # Remove old host key
                            ssh-keygen -f '/var/lib/jenkins/.ssh/known_hosts' -R '${SERVER_IP}' || true
                            
                            # Add new host key
                            ssh-keyscan -H ${SERVER_IP} >> /var/lib/jenkins/.ssh/known_hosts
                            
                            echo "✅ SSH host key updated"
                        """
                    }
                }
            }
        }
        
        stage('Deploy to Server') {
            steps {
                script {
                    // Get Git credentials
                    withCredentials([usernamePassword(
                        credentialsId: GIT_CREDENTIALS_ID,
                        usernameVariable: 'GIT_USERNAME',
                        passwordVariable: 'GIT_PASSWORD'
                    )]) {
                        sshagent(credentials: [SSH_KEY_CREDENTIALS_ID]) {
                            sh """
                                ssh -o StrictHostKeyChecking=no ubuntu@${SERVER_IP} '
                                    set -e
                                    echo "📁 Navigating to deployment directory..."
                                    cd ${DEPLOY_PATH} || exit 1
                                    
                                    echo "🔍 Checking if Git repository exists..."
                                    if [ -d .git ]; then
                                        echo "✅ Git repository found. Pulling latest changes..."
                                        
                                        # Configure Git credentials
                                        git config credential.helper store
                                        echo "https://${GIT_USERNAME}:${GIT_PASSWORD}@git.tech4biz.wiki" > ~/.git-credentials
                                        
                                        git fetch origin
                                        git checkout ${GIT_BRANCH}
                                        git pull origin ${GIT_BRANCH}
                                        
                                        # Clean up credentials
                                        rm -f ~/.git-credentials
                                        git config --unset credential.helper
                                    else
                                        echo "❌ No Git repository found. Cloning..."
                                        cd ..
                                        rm -rf sfs-ui
                                        
                                        # Clone with credentials
                                        git clone -b ${GIT_BRANCH} https://${GIT_USERNAME}:${GIT_PASSWORD}@git.tech4biz.wiki/Tech4Biz-Services/sfs-ui.git sfs-ui
                                        cd sfs-ui
                                    fi
                                    
                                    echo "🔧 Setting up Node.js environment..."
                                    export NVM_DIR="\$HOME/.nvm"
                                    [ -s "\$NVM_DIR/nvm.sh" ] && . "\$NVM_DIR/nvm.sh"
                                    export PATH="/home/ubuntu/.nvm/versions/node/v22.21.1/bin:\$PATH"
                                    
                                    echo "✅ Node version: \$(node --version)"
                                    echo "✅ NPM version: \$(npm --version)"
                                    
                                    echo "📦 Installing dependencies..."
                                    npm install
                                    
                                    echo "🔨 Building application..."
                                    npm run build
                                    
                                    echo "🔄 Managing PM2 process..."
                                    if pm2 list | grep -q "${PM2_APP_NAME}"; then
                                        echo "♻️ Restarting existing PM2 process..."
                                        pm2 restart ${PM2_APP_NAME}
                                    else
                                        echo "🆕 Starting new PM2 process..."
                                        pm2 start npm --name "${PM2_APP_NAME}" -- start
                                    fi
                                    
                                    pm2 save
                                    
                                    echo "✅ Deployment completed successfully!"
                                    
                                    echo "📊 PM2 Status:"
                                    pm2 status
                                '
                            """
                        }
                    }
                }
            }
        }
        
        stage('Verify Deployment') {
            steps {
                script {
                    echo "🔍 Verifying deployment..."
                    sshagent(credentials: [SSH_KEY_CREDENTIALS_ID]) {
                        def pm2Status = sh(
                            script: """
                                ssh -o StrictHostKeyChecking=no ubuntu@${SERVER_IP} '
                                    pm2 jlist | jq -r ".[] | select(.name==\\"${PM2_APP_NAME}\\") | \\"Name: \\(.name) | Status: \\(.pm2_env.status) | CPU: \\(.monit.cpu)% | Memory: \\(.monit.memory / 1048576 | floor)MB\\""
                                '
                            """,
                            returnStdout: true
                        ).trim()
                        
                        env.DEPLOY_SUMMARY = pm2Status ?: "PM2 process ${PM2_APP_NAME} status not available"
                        echo env.DEPLOY_SUMMARY
                    }
                }
            }
        }
    }
    
    post {
        success {
            script {
                def durationMillis = System.currentTimeMillis() - env.DEPLOY_START_TIME.toLong()
                def minutes = (durationMillis / 60000) as Integer
                def seconds = ((durationMillis % 60000) / 1000) as Integer
                
                def msg = """✅ SFS-UI DEPLOYMENT SUCCESS

═══════════════════════════════════════
DEPLOYMENT DETAILS
═══════════════════════════════════════
Server:   ${SERVER_IP}
Path:     ${DEPLOY_PATH}
Branch:   ${GIT_BRANCH}
Commit:   ${env.GIT_COMMIT_SHORT}
Author:   ${env.GIT_AUTHOR}
Build:    #${BUILD_NUMBER}
Duration: ${minutes}m ${seconds}s
Time:     ${new Date().format('yyyy-MM-dd HH:mm:ss')}

═══════════════════════════════════════
COMMIT MESSAGE
═══════════════════════════════════════
${env.GIT_COMMIT_MSG}

═══════════════════════════════════════
APPLICATION STATUS
═══════════════════════════════════════
${env.DEPLOY_SUMMARY ?: 'Status not available'}

═══════════════════════════════════════
DEPLOYMENT STEPS COMPLETED
═══════════════════════════════════════
  ✅ SSH host key verified
  ✅ Git repository synchronized
  ✅ Dependencies installed (npm install)
  ✅ Application built (npm run build)
  ✅ PM2 process started/restarted
  ✅ PM2 configuration saved

═══════════════════════════════════════
LINKS
═══════════════════════════════════════
Jenkins Build:  ${BUILD_URL}
Console Output: ${BUILD_URL}console

🌐 SFS-UI is now live on ${SERVER_IP}
"""
                
                try {
                    mail to: "${EMAIL_RECIPIENTS}",
                         subject: "✅ SFS-UI Deployment SUCCESS - Build #${BUILD_NUMBER} (${minutes}m ${seconds}s)",
                         body: msg
                    echo "✅ Success email sent to: ${EMAIL_RECIPIENTS}"
                } catch (emailError) {
                    echo "⚠️ Failed to send email: ${emailError.message}"
                }
                
                echo msg
            }
        }

        failure {
            script {
                def durationMillis = System.currentTimeMillis() - env.DEPLOY_START_TIME.toLong()
                def minutes = (durationMillis / 60000) as Integer
                def seconds = ((durationMillis % 60000) / 1000) as Integer
                
                def logs = "⚠️ No detailed logs captured."
                if (fileExists("${WORKSPACE}/failure_logs.txt")) {
                    logs = readFile("${WORKSPACE}/failure_logs.txt")
                    if (logs.length() > 50000) {
                        logs = logs.substring(0, 50000) + "\n\n... (logs truncated)"
                    }
                }

                def failureMessage = """❌ SFS-UI DEPLOYMENT FAILED

═══════════════════════════════════════
DEPLOYMENT DETAILS
═══════════════════════════════════════
Server:   ${SERVER_IP}
Path:     ${DEPLOY_PATH}
Branch:   ${GIT_BRANCH}
Commit:   ${env.GIT_COMMIT_SHORT}
Author:   ${env.GIT_AUTHOR}
Build:    #${BUILD_NUMBER}
Duration: ${minutes}m ${seconds}s
Failed Stage: ${env.STAGE_NAME ?: 'Unknown'}
Time:     ${new Date().format('yyyy-MM-dd HH:mm:ss')}

═══════════════════════════════════════
FAILURE LOGS
═══════════════════════════════════════
${logs}

═══════════════════════════════════════
TROUBLESHOOTING TIPS
═══════════════════════════════════════
1. Check SSH connectivity to ${SERVER_IP}
2. Verify Git repository access and credentials
3. Ensure Node.js and npm are installed
4. Check PM2 is properly configured
5. Review application build logs

═══════════════════════════════════════
LINKS
═══════════════════════════════════════
Jenkins Build:  ${BUILD_URL}
Console Output: ${BUILD_URL}console
"""
                
                try {
                    mail to: "${EMAIL_RECIPIENTS}",
                         subject: "❌ SFS-UI Deployment FAILED - Build #${BUILD_NUMBER} - ${env.STAGE_NAME ?: 'Unknown Stage'}",
                         body: failureMessage
                    echo "✅ Failure email sent to: ${EMAIL_RECIPIENTS}"
                } catch (emailError) {
                    echo "⚠️ Failed to send email: ${emailError.message}"
                }
                
                echo failureMessage
            }
        }
    }
}