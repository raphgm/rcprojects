import { LabContent } from '../types/content';

export const blockchainLabs: LabContent[] = [
    {
      projectId: "nft-marketplace-dev",
      environment: "linux",
      description: "In this lab, you will learn to develop an NFT marketplace using blockchain technology.",
      objective: "Design and deploy a secure and scalable NFT marketplace on a blockchain network.",
      missionNumber: 1,
      totalMissions: 6,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Truffle Suite and Ganache",
          instruction: "Install Truffle Suite and Ganache on your local machine to set up a development environment for your NFT marketplace.",
          summary: "Install necessary tools for NFT marketplace development.",
          whyNeeded: "Truffle Suite and Ganache are required to compile, deploy, and test smart contracts on a blockchain network.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "npm install -g truffle ganache",
              explanation: "Install Truffle Suite and Ganache globally using npm."
            },
            {
              text: "ganache-cli",
              explanation: "Start a local Ganache server to simulate a blockchain network."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a New Truffle Project",
          instruction: "Create a new Truffle project and set up a basic directory structure for your NFT marketplace.",
          summary: "Set up a new Truffle project and configure the project directory.",
          whyNeeded: "A new Truffle project is required to compile and deploy smart contracts on a blockchain network.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle init",
              explanation: "Create a new Truffle project using the Truffle init command."
            },
            {
              text: "npm install",
              explanation: "Install dependencies for the Truffle project."
            }
          ]
        },
        {
          id: "step-3",
          title: "Write and Compile Smart Contracts",
          instruction: "Write and compile smart contracts for your NFT marketplace using Solidity.",
          summary: "Write and compile smart contracts for the NFT marketplace.",
          whyNeeded: "Smart contracts are required to implement the logic of the NFT marketplace on a blockchain network.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle compile",
              explanation: "Compile smart contracts using the Truffle compile command."
            },
            {
              text: "truffle migrate",
              explanation: "Deploy smart contracts to the blockchain network using the Truffle migrate command."
            }
          ]
        },
        {
          id: "step-4",
          title: "Deploy the NFT Marketplace",
          instruction: "Deploy the NFT marketplace to the blockchain network using the Truffle migrate command.",
          summary: "Deploy the NFT marketplace to the blockchain network.",
          whyNeeded: "The NFT marketplace needs to be deployed to the blockchain network to make it accessible to users.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle migrate --network <network-name>",
              explanation: "Deploy the NFT marketplace to the specified blockchain network using the Truffle migrate command."
            }
          ]
        },
        {
          id: "step-5",
          title: "Test the NFT Marketplace",
          instruction: "Test the NFT marketplace to ensure it is functioning correctly and securely.",
          summary: "Test the NFT marketplace to ensure it is functioning correctly and securely.",
          whyNeeded: "Testing the NFT marketplace is required to ensure it is functioning correctly and securely.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle test",
              explanation: "Run tests for the NFT marketplace using the Truffle test command."
            }
          ]
        }
      ]
    },
    {
      projectId: "dao-governance-system",
      environment: "linux",
      description: "This lab guides you through the setup and configuration of a Decentralized Autonomous Organization (DAO) governance system on a blockchain network.",
      objective: "Configure a DAO governance system on a blockchain network to enable secure and transparent decision-making processes.",
      missionNumber: 1,
      totalMissions: 6,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Required Blockchain Development Tools",
          instruction: "Install the necessary tools for blockchain development, including a code editor, a blockchain client, and a smart contract compiler.",
          summary: "Set up the development environment for blockchain development.",
          whyNeeded: "To develop and deploy smart contracts on the blockchain network.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt-get update && sudo apt-get install -y nodejs npm",
              explanation: "Update the package list and install Node.js and npm."
            },
            {
              text: "sudo npm install -g truffle",
              explanation: "Install the Truffle framework for smart contract development."
            },
            {
              text: "sudo npm install -g ganache-cli",
              explanation: "Install the Ganache CLI for local blockchain development."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a New Blockchain Network",
          instruction: "Create a new blockchain network using Ganache CLI and configure the network settings.",
          summary: "Set up a local blockchain network for testing and development.",
          whyNeeded: "To test and develop smart contracts on a local blockchain network.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "ganache-cli -p 8545",
              explanation: "Start a new blockchain network on port 8545."
            },
            {
              text: "truffle init",
              explanation: "Create a new Truffle project and initialize the project directory."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy a Smart Contract",
          instruction: "Compile and deploy a smart contract to the blockchain network using Truffle.",
          summary: "Deploy a smart contract to the blockchain network.",
          whyNeeded: "To implement the logic of the DAO governance system on the blockchain network.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle compile",
              explanation: "Compile the smart contract code."
            },
            {
              text: "truffle migrate",
              explanation: "Deploy the smart contract to the blockchain network."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure DAO Governance System",
          instruction: "Configure the DAO governance system by setting up the voting mechanism and implementing the decision-making process.",
          summary: "Configure the DAO governance system to enable secure and transparent decision-making processes.",
          whyNeeded: "To enable secure and transparent decision-making processes within the DAO.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle migrate --reset",
              explanation: "Reset the blockchain network and redeploy the smart contract."
            },
            {
              text: "truffle exec scripts/configure-dao.js",
              explanation: "Configure the DAO governance system by executing a script."
            }
          ]
        },
        {
          id: "step-5",
          title: "Test the DAO Governance System",
          instruction: "Test the DAO governance system by simulating voting and decision-making processes.",
          summary: "Test the DAO governance system to ensure it functions as expected.",
          whyNeeded: "To ensure the DAO governance system functions as expected and is secure.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle exec scripts/test-dao.js",
              explanation: "Test the DAO governance system by executing a script."
            }
          ]
        },
        {
          id: "step-6",
          title: "Deploy the DAO Governance System",
          instruction: "Deploy the DAO governance system to a production blockchain network.",
          summary: "Deploy the DAO governance system to a production blockchain network.",
          whyNeeded: "To enable secure and transparent decision-making processes within the DAO in a production environment.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle migrate --network mainnet",
              explanation: "Deploy the DAO governance system to the mainnet blockchain network."
            }
          ]
        }
      ]
    },
    {
      projectId: "supply-chain-management-blockchain",
      environment: "linux",
      description: "In this lab, you will learn how to implement a blockchain-based supply chain management system. You will create a blockchain network, deploy a smart contract, and interact with it using a client application.",
      objective: "Implement a blockchain-based supply chain management system using Hyperledger Fabric.",
      missionNumber: 1,
      totalMissions: 6,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Docker and Docker Compose",
          instruction: "Install Docker and Docker Compose on your Linux system.",
          summary: "Install the necessary tools to run the blockchain network.",
          whyNeeded: "To create and manage the blockchain network.",
          pillarConnection: "Security",
          commands: [
            {
              text: "sudo apt-get update && sudo apt-get install -y docker.io docker-compose",
              explanation: "Update the package list and install Docker and Docker Compose."
            },
            {
              text: "sudo systemctl start docker && sudo systemctl enable docker",
              explanation: "Start and enable the Docker service."
            }
          ]
        },
        {
          id: "step-2",
          title: "Clone the Supply Chain Management Blockchain Repository",
          instruction: "Clone the supply chain management blockchain repository from GitHub.",
          summary: "Get the source code for the blockchain network.",
          whyNeeded: "To deploy the blockchain network.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "git clone https://github.com/hyperledger-labs/supply-chain-management-blockchain.git",
              explanation: "Clone the repository from GitHub."
            }
          ]
        },
        {
          id: "step-3",
          title: "Build and Deploy the Blockchain Network",
          instruction: "Build and deploy the blockchain network using Docker Compose.",
          summary: "Create and start the blockchain network.",
          whyNeeded: "To create a functional blockchain network.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "cd supply-chain-management-blockchain && docker-compose up -d",
              explanation: "Change into the repository directory and start the blockchain network in detached mode."
            }
          ]
        },
        {
          id: "step-4",
          title: "Interact with the Blockchain Network",
          instruction: "Interact with the blockchain network using the client application.",
          summary: "Use the client application to create and manage supply chain transactions.",
          whyNeeded: "To demonstrate the functionality of the blockchain network.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cd supply-chain-management-blockchain/client && npm start",
              explanation: "Change into the client directory and start the client application."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Blockchain Network",
          instruction: "Verify the blockchain network using the Hyperledger Fabric CLI.",
          summary: "Use the CLI to verify the blockchain network and its functionality.",
          whyNeeded: "To ensure the blockchain network is functioning correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "fabric-ca-client enroll -u https://admin:adminpw@localhost:7054",
              explanation: "Enroll the admin user with the Fabric CA."
            }
          ]
        },
        {
          id: "step-6",
          title: "Clean Up",
          instruction: "Clean up the blockchain network and its resources.",
          summary: "Remove the blockchain network and its resources to free up system resources.",
          whyNeeded: "To free up system resources and maintain a clean environment.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "docker-compose down",
              explanation: "Stop and remove the blockchain network."
            }
          ]
        }
      ]
    },
    {
      projectId: "cryptocurrency-wallet-development",
      environment: "linux",
      description: "Develop a basic cryptocurrency wallet using blockchain technology.",
      objective: "Design and implement a secure cryptocurrency wallet that can store, send, and receive cryptocurrencies.",
      missionNumber: 1,
      totalMissions: 6,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Node.js and npm",
          instruction: "Install Node.js and npm on your Linux system.",
          summary: "Node.js is a JavaScript runtime environment that allows developers to run JavaScript on the server-side. npm is the package manager for Node.js.",
          whyNeeded: "Node.js and npm are required to install the necessary packages for cryptocurrency wallet development.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt-get update && sudo apt-get install nodejs npm",
              explanation: "Update the package list and install Node.js and npm using apt-get."
            },
            {
              text: "node -v && npm -v",
              explanation: "Verify the installation of Node.js and npm by checking their versions."
            }
          ]
        },
        {
          id: "step-2",
          title: "Install Truffle Suite",
          instruction: "Install the Truffle Suite, a set of tools for building, testing, and deploying smart contracts.",
          summary: "Truffle Suite includes Truffle, a development environment for smart contracts, and Ganache, a local blockchain simulator.",
          whyNeeded: "Truffle Suite is required to develop, test, and deploy smart contracts for the cryptocurrency wallet.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "npm install -g truffle",
              explanation: "Install Truffle Suite globally using npm."
            },
            {
              text: "truffle version",
              explanation: "Verify the installation of Truffle Suite by checking its version."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a new Truffle project",
          instruction: "Create a new Truffle project using the Truffle init command.",
          summary: "This command creates a new directory for the project and initializes it with the necessary files.",
          whyNeeded: "A new Truffle project is required to develop the cryptocurrency wallet smart contract.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle init",
              explanation: "Create a new Truffle project using the Truffle init command."
            },
            {
              text: "tree",
              explanation: "Verify that the new project directory has been created with the necessary files."
            }
          ]
        },
        {
          id: "step-4",
          title: "Write the cryptocurrency wallet smart contract",
          instruction: "Write the smart contract for the cryptocurrency wallet using Solidity.",
          summary: "The smart contract defines the logic for the cryptocurrency wallet, including functions for storing, sending, and receiving cryptocurrencies.",
          whyNeeded: "The smart contract is required to implement the functionality of the cryptocurrency wallet.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "touch contracts/Wallet.sol",
              explanation: "Create a new file for the smart contract using the touch command."
            },
            {
              text: "nano contracts/Wallet.sol",
              explanation: "Open the smart contract file in the nano editor to write the contract logic."
            }
          ]
        },
        {
          id: "step-5",
          title: "Compile and deploy the smart contract",
          instruction: "Compile and deploy the smart contract using Truffle.",
          summary: "Truffle compiles the smart contract into bytecode and deploys it to the blockchain.",
          whyNeeded: "The smart contract must be compiled and deployed to the blockchain to implement the functionality of the cryptocurrency wallet.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle compile",
              explanation: "Compile the smart contract into bytecode using Truffle."
            },
            {
              text: "truffle migrate",
              explanation: "Deploy the smart contract to the blockchain using Truffle."
            }
          ]
        }
      ]
    },
    {
      projectId: "defi-application-development",
      environment: "linux",
      description: "This hands-on lab guides you through the development of a Decentralized Finance (DeFi) application using blockchain technology.",
      objective: "Develop a basic DeFi application using a blockchain platform.",
      missionNumber: 1,
      totalMissions: 6,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Truffle Suite",
          instruction: "Install Truffle Suite, a popular development environment for Ethereum-based blockchain applications.",
          summary: "Truffle Suite provides a set of tools for building, testing, and deploying smart contracts.",
          whyNeeded: "Truffle Suite is necessary for developing and testing DeFi applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "npm install -g truffle",
              explanation: "Install Truffle Suite globally using npm."
            },
            {
              text: "truffle version",
              explanation: "Verify the Truffle Suite version installed."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a New Truffle Project",
          instruction: "Create a new Truffle project using the Truffle init command.",
          summary: "This step sets up a basic project structure for your DeFi application.",
          whyNeeded: "A new Truffle project is necessary for building and testing your DeFi application.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle init",
              explanation: "Create a new Truffle project."
            },
            {
              text: "tree",
              explanation: "Verify the project structure."
            }
          ]
        },
        {
          id: "step-3",
          title: "Write a Smart Contract",
          instruction: "Write a simple smart contract using Solidity, the programming language for Ethereum-based blockchain applications.",
          summary: "This step demonstrates how to write a basic smart contract for your DeFi application.",
          whyNeeded: "A smart contract is necessary for implementing the logic of your DeFi application.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "touch contracts/MyContract.sol",
              explanation: "Create a new file for your smart contract."
            },
            {
              text: "nano contracts/MyContract.sol",
              explanation: "Write and save your smart contract."
            }
          ]
        },
        {
          id: "step-4",
          title: "Compile and Deploy the Smart Contract",
          instruction: "Compile and deploy your smart contract using Truffle Suite.",
          summary: "This step demonstrates how to compile and deploy your smart contract to the Ethereum blockchain.",
          whyNeeded: "Compiling and deploying your smart contract is necessary for making it available on the blockchain.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle compile",
              explanation: "Compile your smart contract."
            },
            {
              text: "truffle migrate",
              explanation: "Deploy your smart contract to the Ethereum blockchain."
            }
          ]
        },
        {
          id: "step-5",
          title: "Interact with the Smart Contract",
          instruction: "Interact with your deployed smart contract using Truffle Suite.",
          summary: "This step demonstrates how to interact with your deployed smart contract.",
          whyNeeded: "Interacting with your smart contract is necessary for testing and verifying its functionality.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle console",
              explanation: "Open a Truffle console to interact with your smart contract."
            },
            {
              text: "MyContract.deployed().then(function(instance) { ... })",
              explanation: "Interact with your deployed smart contract."
            }
          ]
        },
        {
          id: "step-6",
          title: "Test and Verify the Smart Contract",
          instruction: "Test and verify your smart contract using Truffle Suite.",
          summary: "This step demonstrates how to test and verify your smart contract.",
          whyNeeded: "Testing and verifying your smart contract is necessary for ensuring its correctness and security.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "truffle test",
              explanation: "Run tests for your smart contract."
            },
            {
              text: "truffle run verify",
              explanation: "Verify your smart contract using Etherscan."
            }
          ]
        }
      ]
    },
    {
      projectId: "blockchain-security-auditing",
      environment: "linux",
      description: "In this lab, you will learn the fundamentals of blockchain security auditing and penetration testing. You will be introduced to various tools and techniques used to identify vulnerabilities in blockchain networks.",
      objective: "To understand the importance of security auditing in blockchain networks and to learn how to identify and exploit vulnerabilities using various tools and techniques.",
      missionNumber: 1,
      totalMissions: 6,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Setting up the Blockchain Network",
          instruction: "Set up a local blockchain network using the Hyperledger Fabric framework.",
          summary: "This step will guide you through the process of setting up a local blockchain network using the Hyperledger Fabric framework.",
          whyNeeded: "To have a test environment to practice security auditing and penetration testing.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git clone https://github.com/hyperledger/fabric.git",
              explanation: "Clone the Hyperledger Fabric repository to your local machine."
            },
            {
              text: "cd fabric",
              explanation: "Navigate to the Hyperledger Fabric repository directory."
            },
            {
              text: "make install",
              explanation: "Install the Hyperledger Fabric dependencies."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configuring the Blockchain Network",
          instruction: "Configure the blockchain network to include multiple nodes and channels.",
          summary: "This step will guide you through the process of configuring the blockchain network to include multiple nodes and channels.",
          whyNeeded: "To have a realistic test environment that simulates a production blockchain network.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cp config.yaml.example config.yaml",
              explanation: "Copy the example configuration file to the current directory."
            },
            {
              text: "echo 'channel1' > channels.txt",
              explanation: "Create a text file containing the name of the first channel."
            },
            {
              text: "echo 'node1' > nodes.txt",
              explanation: "Create a text file containing the name of the first node."
            }
          ]
        },
        {
          id: "step-3",
          title: "Running the Blockchain Network",
          instruction: "Start the blockchain network and join the nodes to the network.",
          summary: "This step will guide you through the process of starting the blockchain network and joining the nodes to the network.",
          whyNeeded: "To have a running blockchain network to practice security auditing and penetration testing.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Start the blockchain network in detached mode."
            },
            {
              text: "docker-compose exec cli peer channel create -o orderer.example.com:7050 -c channel1 -f /etc/hyperledger/fabric/channel/channel1.tx",
              explanation: "Create a new channel on the blockchain network."
            },
            {
              text: "docker-compose exec cli peer channel join -o orderer.example.com:7050 -c channel1",
              explanation: "Join the nodes to the new channel."
            }
          ]
        },
        {
          id: "step-4",
          title: "Security Auditing",
          instruction: "Use various tools and techniques to identify vulnerabilities in the blockchain network.",
          summary: "This step will guide you through the process of using various tools and techniques to identify vulnerabilities in the blockchain network.",
          whyNeeded: "To learn how to identify vulnerabilities in blockchain networks and to practice security auditing.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose exec cli peer chaincode install -n mycc -v 1.0",
              explanation: "Install a new chaincode on the blockchain network."
            },
            {
              text: "docker-compose exec cli peer chaincode instantiate -o orderer.example.com:7050 -C channel1 -n mycc -v 1.0 -c \"{\Args\:\"init\"}\"",
              explanation: "Instantiate the new chaincode on the blockchain network."
            },
            {
              text: "docker-compose exec cli peer chaincode invoke -o orderer.example.com:7050 -C channel1 -n mycc -c \"{\Args\:\"invoke\"}\"",
              explanation: "Invoke the new chaincode on the blockchain network."
            }
          ]
        },
        {
          id: "step-5",
          title: "Penetration Testing",
          instruction: "Use various tools and techniques to exploit vulnerabilities in the blockchain network.",
          summary: "This step will guide you through the process of using various tools and techniques to exploit vulnerabilities in the blockchain network.",
          whyNeeded: "To learn how to exploit vulnerabilities in blockchain networks and to practice penetration testing.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose exec cli peer chaincode query -o orderer.example.com:7050 -C channel1 -n mycc -c \"{\Args\:\"query\"}\"",
              explanation: "Query the blockchain network for data."
            },
            {
              text: "docker-compose exec cli peer chaincode invoke -o orderer.example.com:7050 -C channel1 -n mycc -c \"{\Args\:\"invoke\"}\"",
              explanation: "Invoke the chaincode on the blockchain network."
            },
            {
              text: "docker-compose exec cli peer chaincode upgrade -o orderer.example.com:7050 -C channel1 -n mycc -v 2.0 -c \"{\Args\:\"upgrade\"}\"",
              explanation: "Upgrade the chaincode on the blockchain network."
            }
          ]
        }
      ]
    }
];
