
const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req,res)=>{
    db.query("SELECT * FROM visitors",(err,result)=>res.json(result));
});

router.post('/', (req,res)=>{
    const {name,contact,purpose,host}=req.body;
    db.query("INSERT INTO visitors (visitor_code,name,contact,purpose,host,checkin,status) VALUES (UUID(),?,?,?,?,NOW(),'checked_in')",
    [name,contact,purpose,host],
    ()=>res.send("added"));
});

module.exports = router;
