import http from 'http'

const server= http.createServer((req,res)=>{
    res.end("you requested for somthing")
});
const port=3000;
server.listen(port,()=>console.log(`server is running on port  ${port}`))