const express = require('express');
const router = express.Router();
const URL = require('../models/url');


router.get('/',async (req,res)=>{  
    const AllUrls = await URL.find({});
    
    res.render('home',{AllUrls});
})

router.get('/signup',async(req,res)=>{
     res.render('signup')
})

router.get('/login',async(req,res)=>{
     res.render('login')
})


module.exports = router;