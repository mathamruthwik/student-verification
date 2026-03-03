
const express = require('express');
const auth = require('../middleware/auth');
const StudentProfile = require('../models/StudentProfile');
const AuditLog = require('../models/AuditLog');
const router = express.Router();

router.post('/approve/:id', auth('admin'), async (req,res)=>{
    const profile = await StudentProfile.findById(req.params.id);
    profile.verification_status = "Approved";
    await profile.save();

    await new AuditLog({admin_id:req.user.id,action:"Approved Student"}).save();
    res.json({msg:"Approved"});
});

module.exports = router;
