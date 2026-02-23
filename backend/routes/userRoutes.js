/**
 * =====================================================
 * USER ROUTES
 * =====================================================
 */

const express = require('express');

const {
  createUser,
  getUsers,
  updateUser
} = require('../controllers/userController');

const {
  authenticate,
  authorizeAdmin
} = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', createUser);
router.get('/', authenticate, authorizeAdmin, getUsers);
router.put('/:id', authenticate, authorizeAdmin, updateUser);

module.exports = router;
