import { LabContent } from '../types/content';

export const aiLabs: LabContent[] = [
    {
      projectId: "ai-linux-server-setup",
      environment: "linux",
      description: "This hands-on lab guides you through deploying AI models on Linux servers, focusing on security, reliability, and cost-effectiveness.",
      objective: "Deploy a pre-trained AI model on a Linux server, ensuring secure data transfer, reliable model execution, and cost-efficient resource utilization.",
      missionNumber: 1,
      totalMissions: 4,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Install Docker from the Official Repository",
          instruction: "Configure the official Docker repository and install Docker Engine, CLI, and plugins on your Linux server.",
          summary: "Install Docker from the official repository to ensure the latest version and features.",
          whyNeeded: "Installing from the official repository guarantees access to up-to-date features, security patches, and official plugins like Compose.",
          pillarConnection: "Security/Reliability",
          commands: [
            {
              text: "sudo apt-get update",
              explanation: "Update the package index to prepare for new package installations."
            },
            {
              text: "sudo apt-get install -y ca-certificates curl",
              explanation: "Install prerequisites to fetch and install the Docker GPG key securely."
            },
            {
              text: "sudo install -m 0755 -d /etc/apt/keyrings",
              explanation: "Create a secure directory for the GPG keyring."
            },
            {
              text: "sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc",
              explanation: "Download Docker's official GPG key for package signature verification."
            },
            {
              text: "sudo chmod a+r /etc/apt/keyrings/docker.asc",
              explanation: "Set read permissions on the downloaded GPG key."
            },
            {
              text: "echo \"deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo \"$VERSION_CODENAME\") stable\" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null",
              explanation: "Add the official Docker repository to your APT sources list."
            },
            {
              text: "sudo apt-get update",
              explanation: "Update the package list to index the newly added Docker repository."
            },
            {
              text: "sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin",
              explanation: "Install the official Docker Engine, CLI, Containerd, and Compose plugins."
            },
            {
              text: "sudo systemctl start docker",
              explanation: "Start the Docker service to enable container creation and management."
            }
          ],
          checkCommand: "docker --version",
          expectedOutput: "Docker version"
        },
        {
          id: "step-2",
          title: "Step 2: Pull the AI Model Container Image",
          instruction: "Pull the pre-trained AI model container image from a registry, such as Docker Hub or Google Container Registry.",
          summary: "Pull the AI model container image to ensure it's available for deployment.",
          whyNeeded: "Pulling the image ensures you have the latest version of the AI model and its dependencies.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker pull nginx",
              explanation: "Pull the nginx container image using Docker."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a Docker Compose File",
          instruction: "Create a Docker Compose file to define the container configuration, including the AI model image and any required dependencies.",
          summary: "Create a Docker Compose file to streamline the deployment process.",
          whyNeeded: "A Docker Compose file ensures consistent and reproducible deployments of your AI model.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "vi docker-compose.yml",
              explanation: "Open the Docker Compose file in the vi text editor."
            },
            {
              text: "version: '3'",
              explanation: "Specify the Docker Compose version."
            },
            {
              text: "services:",
              explanation: "Define the services, including the AI model container."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Deploy the AI Model",
          instruction: "Deploy the AI model by running the Docker Compose command, which will create and start the containers defined in the Docker Compose file.",
          summary: "Deploy the AI model to ensure it's running and accessible.",
          whyNeeded: "Deploying the AI model ensures it's available for use in your application or workflow.",
          pillarConnection: "Security/Reliability",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Run the Docker Compose command to deploy the AI model in detached mode."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the AI Model Deployment",
          instruction: "Verify the AI model deployment by checking the container logs and ensuring the model is accessible and functioning correctly.",
          summary: "Verify the AI model deployment to ensure it's working as expected.",
          whyNeeded: "Verifying the deployment ensures the AI model is running correctly and meeting the required performance and accuracy standards.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker-compose logs",
              explanation: "Check the container logs for any errors or issues."
            },
            {
              text: "curl http://localhost:5000/predict",
              explanation: "Verify the AI model is accessible and functioning correctly by sending a prediction request."
            }
          ]
        }
      ]
    },
    {
      projectId: "image-gen-app",
      environment: "linux",
      description: "In this lab, you will learn to build an AI-powered image generation app using a deep learning framework.",
      objective: "To create an AI-powered image generation app that can generate high-quality images from text prompts.",
      missionNumber: 1,
      totalMissions: 4,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Required Libraries",
          instruction: "Install the required libraries for the deep learning framework.",
          summary: "Install the necessary libraries for the project.",
          whyNeeded: "To build the AI-powered image generation app, we need to install the required libraries.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "pip install torch transformers pillow",
              explanation: "Install the PyTorch library, the Hugging Face Transformers library, and the Pillow library."
            },
            {
              text: "pip install git+https://github.com/openai/CLIP.git",
              explanation: "Install the CLIP library, which is a deep learning model for image-text matching."
            }
          ]
        },
        {
          id: "step-2",
          title: "Prepare the Dataset",
          instruction: "Prepare the dataset for the AI-powered image generation app.",
          summary: "Prepare the dataset for the project.",
          whyNeeded: "To train the AI-powered image generation app, we need a large dataset of images and text prompts.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "wget https://example.com/dataset.zip",
              explanation: "Download the dataset from a remote server."
            },
            {
              text: "unzip dataset.zip",
              explanation: "Unzip the downloaded dataset."
            }
          ]
        },
        {
          id: "step-3",
          title: "Train the Model",
          instruction: "Train the AI-powered image generation app model.",
          summary: "Train the model for the project.",
          whyNeeded: "To generate high-quality images, we need to train the AI-powered image generation app model.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "python train.py",
              explanation: "Run the training script to train the model."
            }
          ]
        },
        {
          id: "step-4",
          title: "Test the Model",
          instruction: "Test the AI-powered image generation app model.",
          summary: "Test the model for the project.",
          whyNeeded: "To ensure the model is working correctly, we need to test it.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "python test.py",
              explanation: "Run the testing script to test the model."
            }
          ]
        },
        {
          id: "step-5",
          title: "Deploy the Model",
          instruction: "Deploy the AI-powered image generation app model.",
          summary: "Deploy the model for the project.",
          whyNeeded: "To make the AI-powered image generation app available to users, we need to deploy the model.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "python deploy.py",
              explanation: "Run the deployment script to deploy the model."
            }
          ]
        }
      ]
    },
    {
      projectId: "rag-system",
      environment: "linux",
      description: "This lab will guide you through the setup and configuration of the RAG System for Document Analysis and Retrieval.",
      objective: "Configure the RAG System to analyze and retrieve documents using AI-powered tools.",
      missionNumber: 1,
      totalMissions: 4,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Required Dependencies",
          instruction: "Install the necessary dependencies for the RAG System to function properly.",
          summary: "Install required dependencies for RAG System.",
          whyNeeded: "The RAG System relies on specific dependencies to analyze and retrieve documents.",
          pillarConnection: "Security",
          commands: [
            {
              text: "sudo apt-get update && sudo apt-get install -y python3-pip",
              explanation: "Update the package list and install pip for Python 3."
            },
            {
              text: "pip3 install nltk",
              explanation: "Install the Natural Language Toolkit (NLTK) library for text analysis."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure the RAG System",
          instruction: "Configure the RAG System to connect to the database and set up the AI-powered tools.",
          summary: "Configure RAG System for database connection and AI tools.",
          whyNeeded: "The RAG System needs to be configured to connect to the database and set up the AI-powered tools for document analysis and retrieval.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "sudo vi /etc/rag-system/config.json",
              explanation: "Edit the configuration file to set up the database connection and AI tools."
            },
            {
              text: "sudo systemctl restart rag-system",
              explanation: "Restart the RAG System service to apply the configuration changes."
            }
          ]
        },
        {
          id: "step-3",
          title: "Train the AI Model",
          instruction: "Train the AI model using the labeled dataset to improve the accuracy of document analysis and retrieval.",
          summary: "Train AI model using labeled dataset.",
          whyNeeded: "The AI model needs to be trained using a labeled dataset to improve its accuracy in analyzing and retrieving documents.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "python3 train_model.py --dataset /path/to/dataset",
              explanation: "Train the AI model using the labeled dataset."
            },
            {
              text: "python3 evaluate_model.py --model /path/to/model",
              explanation: "Evaluate the performance of the trained AI model."
            }
          ]
        },
        {
          id: "step-4",
          title: "Test the RAG System",
          instruction: "Test the RAG System to ensure it is functioning correctly and accurately analyzing and retrieving documents.",
          summary: "Test RAG System for functionality and accuracy.",
          whyNeeded: "The RAG System needs to be tested to ensure it is functioning correctly and accurately analyzing and retrieving documents.",
          pillarConnection: "Security",
          commands: [
            {
              text: "python3 test_rag_system.py",
              explanation: "Run the test script to evaluate the RAG System's functionality and accuracy."
            }
          ]
        }
      ]
    },
    {
      projectId: "ai-content-gen",
      environment: "linux",
      description: "Automated Content Generation with AI: This lab will guide you through the process of generating content using AI models and tools.",
      objective: "To understand the basics of AI-powered content generation and its applications.",
      missionNumber: 1,
      totalMissions: 4,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Required Packages",
          instruction: "Install the necessary packages to run the AI content generation model.",
          summary: "Install the required packages to proceed with the lab.",
          whyNeeded: "To run the AI content generation model, we need to install the required packages.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "pip install transformers",
              explanation: "Install the Transformers library, which is required for AI content generation."
            },
            {
              text: "pip install torch",
              explanation: "Install the PyTorch library, which is required for AI content generation."
            }
          ]
        },
        {
          id: "step-2",
          title: "Clone the AI Content Generation Repository",
          instruction: "Clone the repository containing the AI content generation model.",
          summary: "Clone the repository to access the AI content generation model.",
          whyNeeded: "To access the AI content generation model, we need to clone the repository.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git clone https://github.com/username/repo-name.git",
              explanation: "Clone the repository using the provided URL."
            }
          ]
        },
        {
          id: "step-3",
          title: "Train the AI Content Generation Model",
          instruction: "Train the AI content generation model using the provided data.",
          summary: "Train the model to generate high-quality content.",
          whyNeeded: "To generate high-quality content, we need to train the AI content generation model.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "python train_model.py",
              explanation: "Train the model using the provided Python script."
            }
          ]
        },
        {
          id: "step-4",
          title: "Test the AI Content Generation Model",
          instruction: "Test the AI content generation model using a sample input.",
          summary: "Test the model to ensure it generates high-quality content.",
          whyNeeded: "To ensure the model generates high-quality content, we need to test it.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "python test_model.py",
              explanation: "Test the model using the provided Python script."
            }
          ]
        },
        {
          id: "step-5",
          title: "Deploy the AI Content Generation Model",
          instruction: "Deploy the AI content generation model to a production environment.",
          summary: "Deploy the model to generate content in a production environment.",
          whyNeeded: "To generate content in a production environment, we need to deploy the AI content generation model.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "python deploy_model.py",
              explanation: "Deploy the model using the provided Python script."
            }
          ]
        }
      ]
    }
];
