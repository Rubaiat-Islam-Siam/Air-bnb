const path= require('path');
const express = require ('express');
const hostRouter = express.Router();
const rootdir = require ("../utils/pathUtils.js");
hostRouter.get("/",(req,res, next)=>{
    res.render('Home', {registerHome: registerHome});
})

hostRouter.get("/host/add-home",(req,res, next)=>{
    res.render('AddHome');
})

const registerHome = [];

hostRouter.post("/host/add-home",(req,res, next)=>{
    registerHome.push({
        houseName: req.body.home,
        price: req.body.price,
        location: req.body.location
    });
    console.log("Home added successfully: ", req.body);
    res.render('DoneHome');
})

exports.hostRouter =hostRouter;
exports.registerHome = registerHome;