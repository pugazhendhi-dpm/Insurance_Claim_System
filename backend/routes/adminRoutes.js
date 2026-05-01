const express = require('express');
const router  = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const { updateClaimStatus } = require('../controllers/claimController');
const { addPolicy, updatePolicy, deletePolicy } = require('../controllers/policyController');
const { getAllUsers } = require('../controllers/adminController');
const { getAllPayments } = require('../controllers/paymentController');

router.use(protect, adminOnly); // All admin routes protected

router.get('/users',            getAllUsers);
router.put('/claim/:id',        updateClaimStatus);
router.post('/policies',        addPolicy);
router.put('/policies/:id',     updatePolicy);
router.delete('/policies/:id',  deletePolicy);
router.get('/payments',         getAllPayments);

module.exports = router;