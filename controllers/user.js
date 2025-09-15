const mongoose = require('mongoose');
const user= require('../models/users')

async function HandleUser(req,res){
    const{name,email,password}= req.body;
    await user.create({
        name,
        email,
        password
    })

    res.render('home');

}


async function HandleUserLogin(req,res){

    
    const{email,password}= req.body;
    console.log("login attempt", email,password);
    const userfound =  await user.findOne({
        email,
        password
     
    })
   
   
    if(!userfound){
        return res.render('login',{error: "login and password not correct"});
        }

            res.render('home');
    }

   



module.exports = {HandleUser,HandleUserLogin}