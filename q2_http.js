const http = require('http');

const server = http.createServer((req,res)=>{
    if (req) {
        res.end("Welcome to Node.js Server")
        
    } else {
        res.end("404 page not found")
        
        
    }
})

server.listen(3000,()=>{
    console.log("running...");
    
})