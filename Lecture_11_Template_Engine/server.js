import express from "express";

const app =express();

let product=[
    {title:'iphone',price:75000},
    {title:'one plus',price:45000},
    {title:'nord-16',price:60000}
]

app.get('/',(req,res)=>{
    let name="mandeep"
    res.render('index.ejs',{name,product})
})

const port =2000;
app.listen(port,()=>console.log(`server is running on port ${port}`))