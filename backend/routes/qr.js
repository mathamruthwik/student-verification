
const express = require('express');
const crypto = require('crypto');
const auth = require('../middleware/auth');
const QRToken = require('../models/QRToken');
const router = express.Router();

router.post('/generate', auth('admin'), async (req,res)=>{
    const token = crypto.randomBytes(32).toString('hex');
    const expiration = new Date(Date.now() + 10*60*1000);

    const qr = new QRToken({
        student_id:req.body.student_id,
        token,
        expiration_time:expiration
    });

    await qr.save();
    res.json({token,expiration});
});

module.exports = router;
