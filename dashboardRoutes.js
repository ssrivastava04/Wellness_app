const express = require('express');
const router = express.Router();

const {
  addIssue,
  getIssues,
  addMood,
  getMoods
} = require('../controllers/dashboardController');

router.post('/issues', addIssue);
router.get('/issues', getIssues);

router.post('/mood', addMood);
router.get('/mood', getMoods);

module.exports = router;