import http from 'http'
const server = http.createServer((req,res)=>{
    // console.log(req.url)
    // res.end('<h1>Your request has been accepted</>')

    if(req.url==='/wdm'){
        res.end("welcome to the web dev mastery")
    }else if(req.url==='/srk'){
        res.end("we are not able to shoe anything about srk")
    }else{
        res.end("Invalid")
    }
})

const port=5000;
server.listen(port,()=>console.log(`server is running on port ${port}`))