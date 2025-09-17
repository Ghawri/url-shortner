const express = require('express');
const {connectDB} = require('./connection');
const path = require('path');
const cookieParser = require('cookie-parser')
const {restrictedToOnlyLoggedinUser, SpecificToUser} = require('./middleware/auth')

const urlRouter = require('./routers/url');
const staticRouter = require('./routers/staticRoute');
const userRouter = require('./routers/user');


connectDB("mongodb://127.0.0.1:27017/url-Shorter").then(()=>{
    console.log("connected to db");
})

const app = express();
const PORT =8082;

app.set('view engine','ejs');
app.set('views',path.resolve("./views"));



app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({extended:true}));





app.use('/url',restrictedToOnlyLoggedinUser,urlRouter);
app.use('/',SpecificToUser,staticRouter);
app.use('/user',userRouter);













app.listen(PORT,()=>{
        console.log(`server is rinning on port:  ${PORT}` );
})



