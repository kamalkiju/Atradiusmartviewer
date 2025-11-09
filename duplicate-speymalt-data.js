// This script helps identify all the data maps that need to be duplicated for SPEYMALT
// Run this to create a list of all locations where BRAEFORGE LIMITED data exists

const fs = require('fs');

const files = [
  '/components/CompanyDataBlocks.tsx',
  '/components/Dashboard.tsx',
  '/components/PDFPreview.tsx'
];

const results = {};

files.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const lines = content.split('\n');
    const matches = [];
    
    lines.forEach((line, index) => {
      if (line.includes("'BRAEFORGE LIMITED'") || line.includes('"BRAEFORGE LIMITED"')) {
        matches.push({
          lineNumber: index + 1,
          content: line.trim()
        });
      }
    });
    
    if (matches.length > 0) {
      results[file] = matches;
    }
  } catch (error) {
    console.error(`Error reading ${file}:`, error.message);
  }
});

console.log(JSON.stringify(results, null, 2));
console.log(`\nTotal BRAEFORGE LIMITED references found: ${Object.values(results).reduce((sum, arr) => sum + arr.length, 0)}`);
