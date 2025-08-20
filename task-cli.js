#!/usr/bin/env node
// task-cli.js (Step 1: skeleton CLI with help only - no features yet)

const path = require('path');
// We'll use this later for storing tasks in the *current working directory*:
const DATA_FILE = path.join(process.cwd(), 'tasks.json');

const args = process.argv.slice(2);
const command = args[0];

function printHelp() {
  console.log(`
Task Tracker CLI

Usage:
  task-cli add "<description>"
  task-cli update <id> "<new description>"
  task-cli delete <id>
  task-cli mark-in-progress <id>
  task-cli mark-done <id>
  task-cli list
  task-cli list todo
  task-cli list in-progress
  task-cli list done

Notes:
- Tasks are stored in a JSON file named "tasks.json" in the *current directory*.
- All inputs are positional (no flags).
`);
}

if (!command || command === 'help' || command === '--help' || command === '-h') {
  printHelp();
  process.exit(0);
}

console.log(`Command "${command}" is not implemented yet. Try: task-cli help`);
process.exit(0);
