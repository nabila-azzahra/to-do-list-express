const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let todos = [
  { id: 1, task: "Belajar express", done: false }
];

// GET
app.get('/todos', (req, res) => {
  res.json(todos);
});

// POST
app.post('/todos', (req, res) => {
  const newTodo = {
    id: todos.length + 1,
    task: req.body.task,
    done: false
  };
  todos.push(newTodo);
  res.json(newTodo);
});

// PUT
app.put('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (todo) {
    todo.task = req.body.task || todo.task;
    todo.done = req.body.done ?? todo.done;
    res.json(todo);
  } else {
    res.status(404).send('Data tidak ditemukan');
  }
});

// DELETE
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.send('Data berhasil dihapus');
});

app.listen(port, () => {
  console.log(`server jalan di http://localhost:${port}`);
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});