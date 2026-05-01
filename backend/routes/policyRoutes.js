const express = require('express');
const router  = express.Router();
const { getPolicies, getPolicyById } = require('../controllers/policyController');

router.get('/',    getPolicies);
router.get('/:id', getPolicyById);

module.exports = router;