const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 2026;

app.use(cors());
app.use(express.json());

// Mock Login
app.post('/api/auth/login', (req, res) => {
  const { username, password, role } = req.body;
  if (password) {
    return res.json({
      token: "dummy-jwt-token-12345",
      role: role === 'admin' ? "ADMIN" : "STUDENT",
      name: username.split('@')[0],
      userId: 1
    });
  }
  res.status(401).json({ message: "Invalid credentials" });
});

// Mock Register
app.post('/api/auth/register', (req, res) => {
  res.json({ message: "Registered successfully" });
});

let mockProjects = [
  { id: 1, title: "AI Research", description: "Researching artificial intelligence models", status: "Active", progress: 65, deadline: "2026-05-10", groupsCount: 2 },
  { id: 2, title: "Mobile App Development", description: "Building a React Native app", status: "In Progress", progress: 40, deadline: "2026-06-15", groupsCount: 1 },
  { id: 3, title: "Cloud Integration", description: "Integrate AWS services", status: "Not Started", progress: 0, deadline: "2026-08-20", groupsCount: 0 }
];

let mockTasks = [
    { id: 1, title: "Complete UI Mockup", status: "Done", dueDate: "2026-04-10", priority: "High", project: { title: "AI Research" } },
    { id: 2, title: "Integrate Database", status: "In Progress", dueDate: "2026-04-15", priority: "Medium", project: { title: "Mobile App Development" } }
];

// Admin projects
app.get('/api/projects', (req, res) => {
  res.json(mockProjects);
});

app.post('/api/projects', (req, res) => {
  const newProject = { id: Date.now(), ...req.body, status: "Active", progress: 0 };
  mockProjects.push(newProject);
  res.status(201).json(newProject);
});

app.delete('/api/projects/:id', (req, res) => {
  mockProjects = mockProjects.filter(p => p.id != req.params.id);
  res.status(204).send();
});

// Student dashboard
app.get('/api/projects/user/:userId', (req, res) => {
  res.json(mockProjects.slice(0, 2)); // Mock assigned projects
});

app.get('/api/tasks/user/:userId', (req, res) => {
  res.json(mockTasks);
});

app.listen(PORT, () => console.log(`🚀 Mock Backend running on port ${PORT}`));
