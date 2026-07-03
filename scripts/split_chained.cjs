const { Project, SyntaxKind } = require('ts-morph');
const fs = require('fs');

const project = new Project();
const sourceFile = project.addSourceFileAtPath('src/data/cloudLabs.ts');

let splitCount = 0;

sourceFile.forEachDescendant(node => {
    if (node.getKind() === SyntaxKind.PropertyAssignment && node.getName() === 'commands') {
        const initializer = node.getInitializer();
        if (initializer && initializer.getKind() === SyntaxKind.ArrayLiteralExpression) {
            const elements = initializer.getElements();
            let hasChained = false;
            
            // Check if any element has '&&'
            for (const el of elements) {
                if (el.getKind() === SyntaxKind.ObjectLiteralExpression) {
                    const textProp = el.getProperty('text');
                    if (textProp) {
                        const textInit = textProp.getInitializer();
                        if (textInit && textInit.getText().includes('&&')) {
                            hasChained = true;
                            break;
                        }
                    }
                }
            }
            
            if (hasChained) {
                const newElements = [];
                for (const el of elements) {
                    if (el.getKind() === SyntaxKind.ObjectLiteralExpression) {
                        const textProp = el.getProperty('text');
                        const explProp = el.getProperty('explanation');
                        
                        let textStr = textProp ? textProp.getInitializer().getText() : "''";
                        let explStr = explProp ? explProp.getInitializer().getText() : "''";
                        
                        // Clean up quotes for parsing
                        const textVal = textStr.slice(1, -1);
                        
                        // We only handle basic && splits, ignoring complex quotes inside for now
                        if (textVal.includes('&&')) {
                            const parts = textVal.split('&&').map(p => p.trim());
                            parts.forEach((part, idx) => {
                                // Re-wrap with original quote type or default to single quote
                                const quote = textStr[0];
                                const partText = quote + part + quote;
                                
                                let newExplStr = explStr;
                                if (parts.length > 1) {
                                    const explVal = explStr.slice(1, -1);
                                    const explQuote = explStr[0];
                                    newExplStr = explQuote + explVal + ` (Part ${idx + 1})` + explQuote;
                                }
                                
                                newElements.push(`{ text: ${partText}, explanation: ${newExplStr} }`);
                            });
                            splitCount++;
                        } else {
                            newElements.push(el.getText());
                        }
                    } else {
                        newElements.push(el.getText());
                    }
                }
                
                // Replace elements
                initializer.replaceWithText(`[\n${newElements.join(',\n')}\n]`);
            }
        }
    }
});

sourceFile.saveSync();
console.log(`Split chained commands in ${splitCount} places in cloudLabs.ts`);
