const http = require('http');
const fs = require('fs');

const server = http.createServer((req,res)=>{
    let location = "./views/"
     switch (req.url) {
        case "/":
            location += "/home.html"      
            break;
        case "/about":
             location += "/about.html"
            break;
        case "/dashboard":
             location += "/dashboard.html"
            break;
        case "/contact":
             location += "/contact.html"
            break;    
        default:
            location += "/error.html"
            break;
    }
    fs.readFile(location,(err,data)=>{
        if (err) {
            console.log(err);
            
        } else {
            res.end(data)
            
            
        }
    })
    
})




server.listen(3000,()=>{
    console.log("running....");
    
})