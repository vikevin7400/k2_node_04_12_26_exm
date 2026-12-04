const http = require('http');

const server = http.createServer((req,res)=>{
    switch (req.url) {
        case "/":
            res.end("Welcome to Home Page")            
            break;
        case "/about":
            res.end("About Us")
            break;
        case "/contact":
            res.end("Contact Us")
            break;
            
        default:
            res.end("404 page not found")
            break;
    }
})


server.listen(3000,()=>{
    console.log("running...");
    
})

