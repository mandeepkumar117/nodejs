import express from 'express'
import mongoose from 'mongoose';
import {shortUrl,getOriginalUrl} from './Controllers/url.js'

const app=express();

app.use(express.urlencoded({extended:true}))

mongoose.connect("mongodb+srv://mandeepkumar4567852_db_user:mandeep%401234@cluster0.qggxeow.mongodb.net/",
    {
        dbName:"Newnodejs_mastery_course",
    }
).then(()=>console.log("Mongodb connected")).catch((err)=>console.log(err))


//rendring ejs file

app.get('/',(req,res)=>{
    res.render("index.ejs",{shortUrl:null})
})

//shorting url logic
app.post('/short',shortUrl)

//redirect to original url using short code:-dynamic routing
app.get('/:shortCode',getOriginalUrl)

const port=3000;

app.listen(port,()=>console.log(`server is running on port ${port}`))