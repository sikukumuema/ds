
const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/:id',(req,res)=>{
    db.query("SELECT * FROM activities WHERE visitor_id=?",[req.params.id],
    (err,result)=>res.json(result));
});

router.post('/',(req,res)=>{
    const {visitor_id,activity}=req.body;
    db.query("INSERT INTO activities (visitor_id,activity) VALUES (?,?)",
    [visitor_id,activity],()=>res.send("ok"));
});

module.exports=router;
