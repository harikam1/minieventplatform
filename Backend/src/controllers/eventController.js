const events = [];

const createEvent = (req, res) => {
  const event = req.body;
  events.push(event);

  res.status(201).json({
    message: "Event created successfully",
    event
  });
};

const getEvents = (req, res) => {
  res.status(200).json({
    events
  });
};

module.exports = { createEvent, getEvents };
module.exports = { createEvent, getEvents, events };

