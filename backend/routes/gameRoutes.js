const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const auth = require('../middleware/auth');

router.post('/create-room', auth, gameController.createRoom);
router.post('/join-room', auth, gameController.joinRoom);
router.get('/leaderboard', gameController.getLeaderboard);

module.exports = router;
