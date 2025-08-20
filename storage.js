// storage.js
const fs = require('fs');
const path = require('path');

// File path: "tasks.json" in the *current working directory* (not project folder)
const DATA_FILE = path.join(process.cwd(), 'tasks.json');

function loadTasks() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return []; // no file yet, so return empty array
    }
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading tasks.json:", err.message);
    return [];
  }
}

function saveTasks(tasks) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
  } catch (err) {
    console.error("Error writing tasks.json:", err.message);
  }
}

module.exports = { loadTasks, saveTasks };
