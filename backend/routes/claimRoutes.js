const express = require('express');
const router  = express.Router();
const { getClaims, submitClaim } = require('../controllers/claimController');
const { protect } = require('../middleware/auth');

router.get('/',  protect, getClaims);
router.post('/', protect, submitClaim);

module.exports = router;