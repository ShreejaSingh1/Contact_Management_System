const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// GET all contacts
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new contact
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        error: "Name, Email and Phone are required"
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      message
    });

    res.status(201).json(contact);
  } catch (err) {
  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: Object.values(err.errors).map(e => e.message),
    });
  }
  res.status(500).json({ error: "Server error" });
}

});
// UPDATE contact
router.put("/:id", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        error: "Name, Email and Phone are required",
      });
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, message },
      { new: true }
    );

    if (!updatedContact) {
      return res.status(404).json({ error: "Contact not found" });
    }

    res.json(updatedContact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
});




// DELETE contact
router.delete("/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Contact deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
