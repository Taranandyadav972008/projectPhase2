const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { body } = require('express-validator');

// Validation middleware
const validateContact = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('message').notEmpty().withMessage('Message is required')
];

// Routes
router.post('/', validateContact, contactController.createContact);
router.get('/all', contactController.getAllContacts);
router.put('/:id', contactController.updateContactStatus);

module.exports = router;