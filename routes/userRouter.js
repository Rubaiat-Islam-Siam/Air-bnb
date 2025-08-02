
const path = require ('path');

const express = require ('express');
const userRouter = express.Router();
const rootdir = require ("../utils/pathUtils.js");
const {registerHome} = require ('./hostRouter')
const {registerPrice} = require ('./hostRouter')

userRouter.get("/",(req,res, next)=>{
    console.log(registerHome)
    res.render('home',{registerHome : registerHome,registerPrice : registerPrice});
})
userRouter.get("/contact",(req,res,next)=>{
    res.render('contact')
})

userRouter.get("/add-home",(req,res, next)=>{
    res.render('AddHome');
})

userRouter.post("/add-home",(req,res, next)=>{
    res.render('DoneHome');
})


module.exports = userRouter  ;