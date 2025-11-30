import express from 'express'

const app=express();

// C=Create => POST(METHOD)
// R=Read=> => GET(method) 
// U=Update => PUT(method)
// D=Delete => DELETE(method)

app.get('/mandeep',(req,res)=>{
    res.send("This is suman")
})
app.post('/instagram',(req,res)=>{
    
})

const port=4000;

app.listen(port,()=>console.log(`server is running on port ${port}`))