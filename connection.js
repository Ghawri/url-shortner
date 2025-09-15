const mongoose = require('mongoose');

async function connectDB(url){
    try{
        await mongoose.connect(url);
    }catch(err){
        console.log("error in connecting to db",err);
    }
}
 module.exports = {connectDB};