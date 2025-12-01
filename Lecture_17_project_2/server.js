import express from 'express'
import mongoose from 'mongoose';
import multer from 'multer';
import path from 'path'

const app=express();

import { v2 as cloudinary } from 'cloudinary';
cloudinary.config({ 
        cloud_name: 'ddb3ykz4z', 
        api_key: '274699214495678', 
        api_secret: 'LEca7pcYqEHgW5tcgWIpFbP3Vug' // Click 'View API Keys' above to copy your API secret
    });

mongoose.connect("mongodb+srv://mandeepkumar4567852_db_user:mandeep%401234@cluster0.qggxeow.mongodb.net/",
    {
        dbName:"Newnodejs_mastery_course",
    }
).then(()=>console.log("Mongodb connected")).catch((err)=>console.log(err))

//rendring ejs file

app.get('/',(req,res)=>{
    res.render("index.ejs",{url:null})
})

const storage = multer.diskStorage({
  destination: './public/uploads',
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const upload = multer({ storage: storage })


app.post('/upload', upload.single('avatar'), async(req, res) => {
    const file=req.file.path
    res.json({message:"file uploaded"})
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any
})

const port=4000;

app.listen(port,()=>console.log(`server is running on port ${port}`))