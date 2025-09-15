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
       [{timeStamp: {type:Number}}]

        
},
{timestamps: true});

const URL = mongoose.model('URL', urlSchema);

module.exports= URL;