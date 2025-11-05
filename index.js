
const express = require('express');
const app = express();


app.use(express.json());


let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];


app.get('/users', (req, res) => {
  res.json(users);
});


app.post('/users', (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json({ message: "User added", user: newUser });
});


app.put('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const updatedUser = req.body;
  let user = users.find(u => u.id === userId);

  if (!user) return res.status(404).json({ message: "User not found" });

  user.name = updatedUser.name || user.name;
  res.json({ message: "User updated", user });
});


app.delete('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  users = users.filter(u => u.id !== userId);
  res.json({ message: "User deleted" });
});


app.listen(3000, () => console.log("Server running on port 3000"));
