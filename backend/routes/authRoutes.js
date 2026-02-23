/**
 * =====================================================
 * AUTH ROUTES
 * =====================================================
 * Responsibilities:
 * 1. Handle authentication-related endpoints
 * 2. Connect login route to controller
 * =====================================================
 */

const express = require('express');
const { loginUser } = require('../controllers/authController');

const router = express.Router();

router.post('/login', loginUser);

module.exports = router;
