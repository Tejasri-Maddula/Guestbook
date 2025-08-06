const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- MongoDB Connection ---
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('MongoDB connected successfully.');
    // Seed database with initial data if it's empty
    seedDatabase();
  })
  .catch(err => console.error('MongoDB connection error:', err));

// --- Mongoose Schema and Model ---
const messageSchema = new mongoose.Schema({
  author: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

// --- API Routes ---
app.get('/', (req, res) => {
  res.send('Backend is running with MongoDB!');
});

// Get all messages
app.get('/messages', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Post a new message
app.post('/messages', async (req, res) => {
  const { author, text } = req.body;
  try {
    const newMessage = new Message({ author, text });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// --- Seeding function for initial data ---
async function seedDatabase() {
    try {
        const messageCount = await Message.countDocuments();
        if (messageCount === 0) {
            console.log('No messages found, seeding database...');
            await Message.create([
                { author: 'Admin', text: 'Welcome to the Guestbook!' },
                { author: 'Gemini', text: 'This is a 3-tier app running on Docker with MongoDB.' }
            ]);
            console.log('Database seeded.');
        } else {
            console.log('Database already contains data, skipping seed.');
        }
    } catch (err) {
        console.error('Error seeding database:', err);
    }
}


app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});