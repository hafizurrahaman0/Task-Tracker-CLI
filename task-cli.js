#!/usr/bin/env node
// task-cli.js (Step 1: skeleton CLI with help only - no features yet)

const path = require('path');
const { loadTasks, saveTasks } = require('./storage');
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

// debug test for storage
if (command === 'test-storage') {
  const tasks = loadTasks();
  console.log("Currently stored tasks:", tasks);

  tasks.push({ id: 1, description: "dummy task" });
  saveTasks(tasks);
  console.log("Dummy task saved. Run 'task-cli test-storage' again to see it.");
  process.exit(0);
}

if (command === 'add') {
  const description = args[1];
  if (!description) {
    console.error("Error: missing description. Example: task-cli add \"Buy milk\"");
    process.exit(1);
  }

  const tasks = loadTasks();

  // generate id (max id + 1)
  const nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

  const now = new Date().toISOString();
  const newTask = {
    id: nextId,
    description,
    status: "todo",
    createdAt: now,
    updatedAt: now
  };

  tasks.push(newTask);
  saveTasks(tasks);

  console.log(`Task added successfully (ID: ${newTask.id})`);
  process.exit(0);
}

if (command === 'list') {
  const filter = args[1]; // optional status filter: todo | done | in-progress
  const tasks = loadTasks();

  let filtered = tasks;
  if (filter) {
    const validStatuses = ["todo", "done", "in-progress"];
    if (!validStatuses.includes(filter)) {
      console.error(`Invalid filter "${filter}". Use: todo, done, or in-progress.`);
      process.exit(1);
    }
    filtered = tasks.filter(t => t.status === filter);
  }

  if (filtered.length === 0) {
    console.log("No tasks found.");
    process.exit(0);
  }

  console.log("\nYour Tasks:");
  filtered.forEach(task => {
    console.log(
      `#${task.id} [${task.status}] ${task.description} (created: ${task.createdAt})`
    );
  });
  process.exit(0);
}

if (command === 'update') {
  const id = parseInt(args[1]);
  const newDescription = args[2];

  if (!id || !newDescription) {
    console.error("Usage: task-cli update <id> \"<new description>\"");
    process.exit(1);
  }

  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    console.error(`Task with ID ${id} not found.`);
    process.exit(1);
  }

  task.description = newDescription;
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  console.log(`Task ${id} updated successfully.`);
  process.exit(0);
}

if (command === 'mark-in-progress') {
  const id = parseInt(args[1]);
  if (!id) {
    console.error("Usage: task-cli mark-in-progress <id>");
    process.exit(1);
  }

  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    console.error(`Task with ID ${id} not found.`);
    process.exit(1);
  }

  task.status = "in-progress";
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  console.log(`Task ${id} marked as in-progress.`);
  process.exit(0);
}

if (command === 'mark-done') {
  const id = parseInt(args[1]);
  if (!id) {
    console.error("Usage: task-cli mark-done <id>");
    process.exit(1);
  }

  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    console.error(`Task with ID ${id} not found.`);
    process.exit(1);
  }

  task.status = "done";
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  console.log(`Task ${id} marked as done.`);
  process.exit(0);
}

if (command === 'delete') {
  const id = parseInt(args[1]);
  if (!id) {
    console.error("Usage: task-cli delete <id>");
    process.exit(1);
  }

  let tasks = loadTasks();
  const initialLength = tasks.length;

  tasks = tasks.filter(t => t.id !== id);

  if (tasks.length === initialLength) {
    console.error(`Task with ID ${id} not found.`);
    process.exit(1);
  }

  saveTasks(tasks);
  console.log(`Task ${id} deleted successfully.`);
  process.exit(0);
}


console.log(`Command "${command}" is not implemented yet. Try: task-cli help`);
process.exit(0);
