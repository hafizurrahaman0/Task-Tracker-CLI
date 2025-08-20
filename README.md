# Task Tracker CLI

A simple command-line tool to manage tasks (add, update, mark, delete, list).  

Built with **Node.js**, no external libraries.

## Installation

```bash
git clone https://github.com/hafizurrahaman0/Task-Tracker-CLI.git
cd task-tracker-cli
npm install
npm link
```

## Usage

```bash
# Add tasks
task-cli add "Buy groceries"

# Update description
task-cli update 1 "Buy groceries and cook dinner"

# Mark status
task-cli mark-in-progress 1
task-cli mark-done 1

# Delete
task-cli delete 1

# List
task-cli list
task-cli list todo
task-cli list in-progress
task-cli list done
```

Tasks are stored in a tasks.json file in the current working directory.