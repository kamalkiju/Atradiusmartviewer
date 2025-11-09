/**
 * Script to duplicate the 2021 financial data section into years 2020, 2019, 2018, and 2017
 * 
 * Usage: node duplicate-financial-data.js
 */

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'components', 'CompanyDataBlocks.tsx');

// Read the file
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

// Find the start and end of the 2021 content
const year2021Start = lines.findIndex(line => line.includes('{/* Balance Sheet Heading */}') && lines[line.index - 2] && lines[line.index - 2].includes('expandedFinancialMain'));
const year2021End = lines.findIndex((line, index) => index > year2021Start && line.includes('{/* YEAR 2020 Section */}'));

console.log(`Found 2021 section from line ${year2021Start} to ${year2021End}`);

// Extract the 2021 content (excluding the outer div tags)
const year2021Content = lines.slice(year2021Start, year2021End - 1);

console.log(`Extracted ${year2021Content.length} lines from 2021 section`);

// Replace placeholders for each year
const years = [
  { year: '2020', searchText: '[2020 Financial data follows the same structure as 2021' },
  { year: '2019', searchText: '[2019 Financial data follows the same structure as 2021' },
  { year: '2018', searchText: '[2018 Financial data follows the same structure as 2021' },
  { year: '2017', searchText: '[2017 Financial data follows the same structure as 2021' }
];

let updatedLines = [...lines];

years.forEach(({ year, searchText }) => {
  console.log(`\nProcessing year ${year}...`);
  
  // Find the placeholder
  const placeholderStart = updatedLines.findIndex(line => line.includes(searchText));
  
  if (placeholderStart === -1) {
    console.log(`  ERROR: Could not find placeholder for year ${year}`);
    return;
  }
  
  console.log(`  Found placeholder at line ${placeholderStart}`);
  
  // Find the end of the placeholder section (the closing div and closing brace)
  let placeholderEnd = placeholderStart;
  let depth = 0;
  for (let i = placeholderStart - 1; i < updatedLines.length; i++) {
    if (updatedLines[i].includes('<div className="p-6">')) {
      depth++;
    }
    if (updatedLines[i].includes('</div>') && depth > 0) {
      depth--;
      if (depth === 0) {
        placeholderEnd = i + 1; // Include the })
        break;
      }
    }
  }
  
  console.log(`  Placeholder ends at line ${placeholderEnd}`);
  
  // Remove the placeholder content
  const before = updatedLines.slice(0, placeholderStart - 2); // -2 to remove <p> and <div className="p-6">
  const after = updatedLines.slice(placeholderEnd);
  
  // Insert the 2021 content
  updatedLines = [
    ...before,
    ...year2021Content,
    ...after
  ];
  
  console.log(`  Replaced placeholder with ${year2021Content.length} lines`);
  console.log(`  New total lines: ${updatedLines.length}`);
});

// Write the updated content back to the file
const updatedContent = updatedLines.join('\n');
fs.writeFileSync(filePath, updatedContent, 'utf8');

console.log(`\n✅ Successfully duplicated financial data to all years!`);
console.log(`Total lines in file: ${updatedLines.length}`);
