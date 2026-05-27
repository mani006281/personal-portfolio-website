const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Store messages in memory (acts as simple database)
const messages = [];

// ===== API ROUTES =====

// GET - Home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST - Contact form
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email and message are required!'
    });
  }

  const newMessage = {
    id: messages.length + 1,
    name,
    email,
    subject: subject || 'No Subject',
    message,
    date: new Date().toISOString()
  };

  messages.push(newMessage);
  console.log('New message received:', newMessage);

  res.status(200).json({
    success: true,
    message: 'Message received successfully!'
  });
});

// GET - View all messages (for testing)
app.get('/api/messages', (req, res) => {
  res.json({
    success: true,
    count: messages.length,
    data: messages
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});