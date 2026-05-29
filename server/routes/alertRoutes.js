const express = require('express');
const {
  createAlert,
  deleteAlert,
  getAlerts,
  updateAlert
} = require('../controllers/alertController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.get('/', getAlerts);
router.post('/', createAlert);
router.patch('/:alertId', updateAlert);
router.delete('/:alertId', deleteAlert);

module.exports = router;
