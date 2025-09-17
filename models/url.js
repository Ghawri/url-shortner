const mongoose = require('mongoose');
const urlSchema = mongoose.Schema( {
    redirectUrl: {
        type:String,
        required: true,
    },
    shortUrl:{
        type : String,
        required: true,
        unique: true,

    },
    visitedHistory:
       [{timeStamp: {type:Number}}],
    
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users'
        
    }   

        
},
{timestamps: true});

const URL = mongoose.model('URL', urlSchema);

module.exports= URL;