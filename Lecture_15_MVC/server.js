import express from 'express'
import mongoose from 'mongoose';
import {userRegister} from './controllers/user.js'

const app=express();

app.use(express.urlencoded({ extended: true })); //yahan per express se data aayega

mongoose.connect("mongodb+srv://mandeepkumar4567852_db_user:mandeep%401234@cluster0.qggxeow.mongodb.net/",
    {
        dbName:"Newnodejs_mastery_course",
    }
).then(()=>console.log("Mongodb connected")).catch((err)=>console.log(err))

app.get('/',(req,res)=>{
    res.render('index.ejs')
})

app.post('/form-submit',userRegister);

const port=2000;
app.listen(port,()=>console.log(`server is running is on port${port} `))