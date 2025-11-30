import express from 'express'
import mongoose from 'mongoose';

const app=express();

mongoose.connect("mongodb+srv://mandeepkumar4567852_db_user:mandeep%401234@cluster0.qggxeow.mongodb.net/",
    {
        dbName:"Newnodejs_mastery_course",
    }
).then(()=>console.log("Mongodb connected")).catch((err)=>console.log(err))

const port=3000;

app.listen(port,()=>console.log(`server is running on port ${port}`))