const { Project, SyntaxKind } = require('ts-morph');
const fs = require('fs');

const project = new Project();
const sourceFile = project.addSourceFileAtPath('src/data/cloudLabs.ts');

const extractedSteps = [];

// Find all object literals that have 'commands', 'checkCommand', and 'expectedOutput'
sourceFile.forEachDescendant(node => {
    if (node.getKind() === SyntaxKind.ObjectLiteralExpression) {
        const properties = node.getProperties();
        
        let hasCommands = false;
        let hasCheckCommand = false;
        let hasExpectedOutput = false;
        
        const stepData = {};

        for (const prop of properties) {
            if (prop.getKind() === SyntaxKind.PropertyAssignment) {
                const name = prop.getName();
                if (name === 'id') stepData.id = prop.getInitializer().getText();
                if (name === 'commands') {
                    hasCommands = true;
                    stepData.commandsNodeText = prop.getInitializer().getText();
                    
                    const initializer = prop.getInitializer();
                    if (initializer.getKind() === SyntaxKind.ArrayLiteralExpression) {
                        stepData.commands = initializer.getElements().map(el => {
                            if (el.getKind() === SyntaxKind.ObjectLiteralExpression) {
                                const cmdProps = el.getProperties();
                                const cmd = {};
                                for (const cp of cmdProps) {
                                    if (cp.getKind() === SyntaxKind.PropertyAssignment) {
                                        cmd[cp.getName()] = cp.getInitializer().getText();
                                    }
                                }
                                return cmd;
                            }
                            return null;
                        }).filter(Boolean);
                    }
                }
                if (name === 'checkCommand') {
                    hasCheckCommand = true;
                    stepData.checkCommand = prop.getInitializer().getText();
                }
                if (name === 'expectedOutput') {
                    hasExpectedOutput = true;
                    stepData.expectedOutput = prop.getInitializer().getText();
                }
            }
        }
        
        if (hasCommands && hasCheckCommand && hasExpectedOutput) {
            extractedSteps.push({
                nodeText: node.getText(),
                start: node.getStart(),
                end: node.getEnd(),
                ...stepData
            });
        }
    }
});

fs.writeFileSync('labs_data.json', JSON.stringify(extractedSteps, null, 2));
console.log(`Extracted ${extractedSteps.length} steps.`);
