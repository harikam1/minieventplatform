const express = require("express");
const router = express.Router();

const {
  registerEvent,
  getRegistrations,
  getRegistrationsByEvent,
  clearRegistrations
} = require("../controllers/registrationController");


// POST register
router.post("/registrations", registerEvent);

// GET all registrations
router.get("/registrations", getRegistrations);

// DELETE all registrations
router.delete("/registrations", clearRegistrations);

router.get("/registrations/:eventName", getRegistrationsByEvent);


module.exports = router;
