import express from 'express'
import path from 'path'

const app=express();


//send response

const products=[
    {title:'iphone - 13',price:75000},
    {title:'onpluse - 14',price:45000},
    {title:'google pixel',price:55000},
    {title:'iphone - 16',price:85000},
]

app.get('/',(req,res)=>{
    // res.json({
    //     message:"fetched all products",
    //     jo_chahe:"de sakte hai",
    //     product:products,
    //     sucess:true
    // })

    //send in html

    // res.send('<h1>This is your response</h1>') 


    const dir=path.resolve();

    // console.log("my path",dir);
    
    const url=path.join(dir,'./index.html')

    console.log("full path = ",url)

    res.sendFile(url)
})


const port=5000;
app.listen(port,()=>console.log(`server is ruuning on port ${port}`))