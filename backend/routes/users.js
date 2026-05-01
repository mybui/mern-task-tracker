const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');

router.post('/', userController.register);
router.post('/login', userController.login);
router.get('/me', authMiddleware, userController.getMe);

module.exports = router;
