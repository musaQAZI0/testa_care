const express = require('express');
const router = express.Router();
const {
  submitContact,
  getContacts,
  getContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');
const { contactValidation, validate } = require('../middleware/validator');

// Public route
router.post('/', contactValidation, validate, submitContact);

// Protected routes
router.get('/', protect, authorize('admin', 'editor'), getContacts);
router.get('/:id', protect, authorize('admin', 'editor'), getContact);
router.put('/:id', protect, authorize('admin', 'editor'), updateContact);
router.delete('/:id', protect, authorize('admin'), deleteContact);

module.exports = router;
