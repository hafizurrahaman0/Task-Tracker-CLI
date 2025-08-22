# 📋 Task Tracker CLI

A simple **Command Line Interface (CLI) Task Tracker** built with **Node.js**.
Manage your tasks directly from the terminal — add, list, update, mark as done/in-progress, and delete tasks.

All tasks are stored in a `tasks.json` file in your **current working directory**, making it easy to use anywhere.

---

## 🚀 Features

* Add new tasks with description
* List all tasks or filter by status (`todo`, `in-progress`, `done`)
* Update task descriptions
* Mark tasks as `in-progress` or `done`
* Delete tasks by ID
* Persistent storage with JSON file
* No external libraries — **pure Node.js**

---

## 📸 Screenshots

### Add and List Tasks

![screenshot-add-list](./screenshots/add-list.png)

### Update and Mark Tasks

![screenshot-update-mark](./screenshots/update-mark.png)

### Delete Tasks

![screenshot-delete](./screenshots/delete.png)

---

## ⚙️ Installation

Clone the repo and set up globally with `npm link`:

```bash
git clone https://github.com/hafizurrahaman0/Task-Tracker-CLI.git
cd task-tracker-cli
npm install
npm link
```

Now you can use the CLI globally via `task-cli`.

---

## 📖 Usage

### Add a Task

```bash
task-cli add "Buy groceries"
# Output: Task added successfully (ID: 1)
```

### Update a Task

```bash
task-cli update 1 "Buy groceries and cook dinner"
# Output: Task 1 updated successfully.
```

### Mark Task as In Progress or Done

```bash
task-cli mark-in-progress 1
# Output: Task 1 marked as in-progress.

task-cli mark-done 1
# Output: Task 1 marked as done.
```

### Delete a Task

```bash
task-cli delete 1
# Output: Task 1 deleted successfully.
```

### List Tasks

```bash
task-cli list
# Lists all tasks

task-cli list todo
task-cli list in-progress
task-cli list done
# Lists tasks filtered by status
```

---

## 📂 Data Storage

Tasks are stored in a `tasks.json` file inside the directory where you run the command. Example structure:

```json
[
  {
    "id": 1,
    "description": "Buy groceries",
    "status": "done",
    "createdAt": "2025-08-21T19:34:55.123Z",
    "updatedAt": "2025-08-21T20:01:12.456Z"
  }
]
```

---

## 🛠️ Tech Stack

* Node.js
* File System (fs) module
* JSON storage

---

## 💡 Future Improvements

* Search tasks by keyword
* Display tasks in a table format
* Archive completed tasks
* Export tasks to CSV/Markdown

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).