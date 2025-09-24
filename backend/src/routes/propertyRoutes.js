const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const { listProperties, addPropertyHandler, buyProperty, myTransactions } = require('../controllers/propertyController');

const router = express.Router();

router.get('/', listProperties);
router.post('/add', authMiddleware, addPropertyHandler);
router.post('/buy/:id', authMiddleware, buyProperty);
router.get('/my-transactions', authMiddleware, myTransactions);

module.exports = router;


