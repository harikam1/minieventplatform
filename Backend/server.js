// server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // to parse JSON body

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/eventDB')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));


// Mongoose Schema & Model
const registrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  event: { type: String, required: true },
  registeredAt: { type: Date, default: Date.now }
});

const Registration = mongoose.model('Registration', registrationSchema);

// POST: Add new registration
app.post('/api/registrations', async (req, res) => {
  const { name, email, event } = req.body;

  if (!name || !email || !event) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Optional: prevent duplicate registrations
  const exists = await Registration.findOne({ email, event });
  if (exists) {
    return res.status(400).json({ message: "Already registered for this event" });
  }

  const newReg = new Registration({ name, email, event });
  await newReg.save();

  res.status(201).json({ message: "Registration successful" });
});

// GET: Fetch registrations by event
app.get('/api/registrations/:event', async (req, res) => {
  const eventName = req.params.event;

  const registrations = await Registration.find({ event: eventName });

  if (registrations.length === 0) {
    return res.status(200).json({ message: "No registrations found for this event" });
  }

  // Remove redundant event field
  const cleanRegs = registrations.map(r => ({ name: r.name, email: r.email }));

  res.status(200).json({
    event: eventName,
    registrations: cleanRegs
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
