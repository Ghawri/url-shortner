const express = require('express');
const router = express.Router();
const URL = require('../models/url');


router.get('/',async (req,res)=>{  
     if(!req.user) return res.redirect('/login');
    const AllUrls = await URL.find({createdBy:req.user._id});
    
    res.render('home',{AllUrls});
})

router.get('/signup',async(req,res)=>{
     res.render('signup')
})

router.get('/login',async(req,res)=>{
     res.render('login')
})


module.exports = router;