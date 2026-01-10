const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const { register, httpRequestDurationMicroseconds, httpRequestsTotal, httpErrorsTotal } = require('./metrics');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

// Middleware to count requests and measure duration
app.use((req, res, next) => {
  const end = httpRequestDurationMicroseconds.startTimer();
  const route = req.path;
  const method = req.method;

  res.on('finish', () => {
    end({ route, code: res.statusCode, method });
    httpRequestsTotal.inc({ method, route, code: res.statusCode });
    if (res.statusCode >= 400) {
      httpErrorsTotal.inc({ method, route, code: res.statusCode });
    }
  });
  next();
});

// Prometheus Metrics Endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Root Route
app.get('/', (req, res) => {
  res.send('Backend Validation Project Running');
});

// --- CRUD Endpoints for Users ---

// GET all users
app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST create user
app.post('/users', async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  try {
    const user = await prisma.user.create({
      data: { name, email },
    });
    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET user by ID
app.get('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT update user
app.put('/users/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  try {
    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { name, email },
    });
    res.json(user);
  } catch (error) {
    console.error(error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE user
app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
