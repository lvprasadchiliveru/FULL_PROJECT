const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const app = express();
const PORT = 2026;

app.use(cors());
app.use(express.json());

// MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
  database: process.env.DB_NAME || 'lms_project',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Prasad@2006',
  waitForConnections: true,
  connectionLimit: 10,
});

// Auto-create tables on startup
async function initDB() {
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS user (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      name VARCHAR(255) NOT NULL,
      role ENUM('ADMIN','STUDENT') NOT NULL DEFAULT 'STUDENT'
    )`);
    await pool.query(`CREATE TABLE IF NOT EXISTS project (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      status VARCHAR(50) DEFAULT 'Active',
      progress INT DEFAULT 0,
      deadline DATE,
      groups_count INT DEFAULT 0
    )`);
    await pool.query(`CREATE TABLE IF NOT EXISTS project_group (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      project_id INT,
      FOREIGN KEY (project_id) REFERENCES project(id) ON DELETE CASCADE
    )`);
    await pool.query(`CREATE TABLE IF NOT EXISTS project_group_members (
      id INT AUTO_INCREMENT PRIMARY KEY,
      project_group_id INT,
      user_id INT,
      FOREIGN KEY (project_group_id) REFERENCES project_group(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
    )`);
    await pool.query(`CREATE TABLE IF NOT EXISTS task (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255),
      status VARCHAR(50) DEFAULT 'Not Started',
      due_date DATE,
      priority VARCHAR(50) DEFAULT 'Medium',
      project_id INT,
      assigned_user_id INT,
      FOREIGN KEY (project_id) REFERENCES project(id) ON DELETE CASCADE,
      FOREIGN KEY (assigned_user_id) REFERENCES user(id) ON DELETE SET NULL
    )`);
    await pool.query(`CREATE TABLE IF NOT EXISTS submission (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255),
      file_url VARCHAR(500),
      submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      project_id INT,
      user_id INT,
      FOREIGN KEY (project_id) REFERENCES project(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
    )`);
    console.log('✅ Database tables verified/created');
  } catch (err) {
    console.error('❌ DB init error:', err.message);
  }
}
initDB();

// ── Auth ─────────────────────────────────────────────────────────────────────

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }
  try {
    const [rows] = await pool.query(
      'SELECT * FROM user WHERE username = ?',
      [username]
    );
    if (rows.length === 0 || rows[0].password !== password) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    const user = rows[0];
    return res.json({
      token: 'dummy-jwt-token-' + user.id,
      role: user.role,          // e.g. 'ADMIN' or 'STUDENT'
      name: user.name,
      userId: user.id
    });
  } catch (err) {
    console.error('Login error:', err.message);
    return res.status(500).json({ message: 'Server error.' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { username, password, name, role } = req.body;
  if (!username || !password || !name) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  try {
    const [existing] = await pool.query(
      'SELECT id FROM user WHERE username = ?',
      [username]
    );
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Username already exists.' });
    }
    const userRole = (role || 'student').toUpperCase();
    const [result] = await pool.query(
      'INSERT INTO user (username, password, name, role) VALUES (?, ?, ?, ?)',
      [username, password, name, userRole]
    );
    console.log('Registered new user ID:', result.insertId);
    return res.json({ message: 'Registered successfully.', userId: result.insertId });
  } catch (err) {
    console.error('Register error:', err.message);
    return res.status(500).json({ message: 'Server error.' });
  }
});

// ── Projects ─────────────────────────────────────────────────────────────────

app.get('/api/projects', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM project');
    res.json(rows);
  } catch {
    res.json([]);
  }
});

app.post('/api/projects', async (req, res) => {
  const { title, description, deadline } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO project (title, description, status, progress, deadline) VALUES (?, ?, ?, ?, ?)',
      [title, description || '', 'Active', 0, deadline || null]
    );
    const [rows] = await pool.query('SELECT * FROM project WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Failed to create project.' });
  }
});

app.delete('/api/projects/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM project WHERE id = ?', [req.params.id]);
    res.status(204).send();
  } catch {
    res.status(500).json({ message: 'Failed to delete project.' });
  }
});

app.get('/api/projects/user/:userId', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT DISTINCT p.* FROM project p
       JOIN project_group pg ON pg.project_id = p.id
       JOIN project_group_members m ON m.project_group_id = pg.id
       WHERE m.user_id = ?`,
      [req.params.userId]
    );
    res.json(rows);
  } catch {
    res.json([]);
  }
});

// ── Tasks ─────────────────────────────────────────────────────────────────────

app.get('/api/tasks/user/:userId', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.*, p.title as project_title FROM task t
       LEFT JOIN project p ON p.id = t.project_id
       WHERE t.assigned_user_id = ?`,
      [req.params.userId]
    );
    res.json(rows.map(r => ({ ...r, project: { title: r.project_title } })));
  } catch {
    res.json([]);
  }
});

// ── Users (for admin view) ────────────────────────────────────────────────────

app.get('/api/users', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, name, username, role FROM user');
    res.json(rows);
  } catch {
    res.json([]);
  }
});

// ─────────────────────────────────────────────────────────────────────────────

app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
