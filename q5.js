const fs = require('fs');

// fs.writeFile("student.txt","vinayak",(err)=>{
//     if (err) {
//         console.log(err``);
        
//     } else {
//         console.log("file created");
        
//     }
// })

fs.readFile("student.txt",(err,data)=>{
    if (err) {
        console.log(err);
        
    } else {
        console.log(data.toString());
        
        
    }
})

// fs.appendFile("student.txt","\n itzvinayak@gmail.com",(err)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
//         console.log("data added...");
        
        
//     }
// })

// fs.unlink("delete.txt",(err)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
//         console.log("file deleted...");
        
        
//     }
// })

fs.mkdir("StudentData",(err)=>{
    if (err) {
        console.log(err);
        
    } else {
        console.log("folder created");
        
        
    }
    
})

// fs.rmdir("StudentData",(err)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
        
//         console.log("folder deleted");
        
//     }
// })