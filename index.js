const express = require('express');
const {connectDB} = require('./connection');
const path = require('path');
const URL = require('./models/url');

const app = express();
const PORT =8082;

app.set('view engine','ejs');
app.set('views',path.resolve("./views"));


const urlRouter = require('./routers/url');
const staticRouter = require('./routers/staticRoute');
const userRouter = require('./routers/user')

connectDB("mongodb://127.0.0.1:27017/url-Shorter").then(()=>{
    console.log("connected to db");
})

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/url',urlRouter);
app.use('/',staticRouter);
app.use('/user',userRouter);











app.listen(PORT,()=>{
        console.log(`server is rinning on port:  ${PORT}` );
})



