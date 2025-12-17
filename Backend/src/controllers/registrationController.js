const registrations = [];
const { events } = require("./eventController");

const registerEvent = (req, res) => {
  let { name, email, event } = req.body;

  // 1️⃣ Trim inputs
  name = name?.trim();
  email = email?.trim();
  event = event?.trim();

  // 2️⃣ Validation
  if (!name || !email || !event) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  // 3️⃣ Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Invalid email format"
    });
  }

  // 4️⃣ Duplicate check
  const alreadyRegistered = registrations.find(
    r => r.email === email && r.event === event
  );

  if (alreadyRegistered) {
    return res.status(409).json({
      message: "User already registered for this event"
    });
  }

  // 5️⃣ Register
  const registration = { name, email, event };
  registrations.push(registration);

  res.status(201).json({
    message: "Registration successful",
    registration
  });
};

// GET all registrations
const getRegistrations = (req, res) => {
  res.status(200).json({ registrations });
};

// DELETE all registrations
const clearRegistrations = (req, res) => {
  registrations.length = 0;
  res.status(200).json({
    message: "All registrations cleared successfully"
  });
};
// GET registrations by event name
const getRegistrationsByEvent = (req, res) => {
  const { eventName } = req.params;

  const filteredRegistrations = registrations.filter(
    r => r.event === eventName
  );

  if (filteredRegistrations.length === 0) {
    return res.status(404).json({
      message: "No registrations found for this event"
    });
  }

  res.status(200).json({
    event: eventName,
    registrations: filteredRegistrations
  });
};

module.exports = {
  registerEvent,
  getRegistrations,
  getRegistrationsByEvent,
  clearRegistrations
};
