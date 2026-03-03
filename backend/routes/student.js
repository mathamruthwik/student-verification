
const express = require('express');
const auth = require('../middleware/auth');
const StudentProfile = require('../models/StudentProfile');
const router = express.Router();

router.post('/submit', auth('student'), async (req,res)=>{
    const profile = await StudentProfile.findOne({user_id:req.user.id});
    if(profile && profile.verification_status === "Pending")
        return res.status(400).json({msg:"Cannot edit during pending"});

    const newProfile = new StudentProfile({
        user_id: req.user.id,
        personal_data: req.body,
        verification_status: "Pending"
    });
    await newProfile.save();
    res.json({msg:"Submitted for verification"});
});

module.exports = router;
