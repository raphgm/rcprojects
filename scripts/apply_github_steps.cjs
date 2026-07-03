const { Project, SyntaxKind } = require('ts-morph');
const fs = require('fs');

const project = new Project();
const sourceFile = project.addSourceFileAtPath('src/data/cloudLabs.ts');

const githubStep = `{
        id: 'step-github-push',
        title: 'Push to GitHub (Optional Local Practice)',
        instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
        summary: 'Save your local practice work to GitHub.',
        whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
        pillarConnection: 'Operational Excellence - version control provides a source of truth.',
        commands: [
          { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
          { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
          { text: 'git add .', explanation: 'Stages all modified files for commit.' },
          { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
          { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
        ],
        checkCommand: 'git log -1 --oneline',
        expectedOutput: 'Completed lab work'
      }`;

let modifiedCount = 0;

sourceFile.forEachDescendant(node => {
    if (node.getKind() === SyntaxKind.PropertyAssignment && node.getName() === 'steps') {
        const initializer = node.getInitializer();
        if (initializer && initializer.getKind() === SyntaxKind.ArrayLiteralExpression) {
            // Remove the old step if it was added previously to avoid duplicates/outdated steps
            const elements = initializer.getElements();
            const lastElement = elements[elements.length - 1];
            if (lastElement && (lastElement.getText().includes('Push to GitHub') || lastElement.getText().includes('step-github-push'))) {
                initializer.removeElement(elements.length - 1);
            }
            
            initializer.addElement(githubStep);
            modifiedCount++;
        }
    }
});

sourceFile.saveSync();
console.log(`Updated GitHub step in ${modifiedCount} labs in cloudLabs.ts`);
