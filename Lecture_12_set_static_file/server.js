import express from 'express';
import path from 'path'

const app = express();

app.use(express.static(path.join(path.resolve(),'public'))) // this is also calles server side rendring (SSR)

app.get('/',(req,res)=>{
    res.render('index.ejs')
})

const port=3000;
app.listen(port,()=>console.log(`server is running on port ${port}`))
