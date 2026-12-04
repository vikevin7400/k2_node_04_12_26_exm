const mongoose = require('mongoose');
const {connectDB} = require('./db');

const studentSchema = mongoose.Schema({
        name :{
             type: String,
             min: 3,
             required : true
        },
        email :{
            type:String,
            unique: true,
            required: [true,"the email is required"],
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },
        age: {
            type: Number,
            min: 5,
            max: 100
        },
        gender: {
            type:String,
            enum: ["male","female","other"],
            required: true    
        },
        subjects:{
            type:String,
        },
        address:{
            type: String,
            min:10
        }    

},{timestamps:true})


const studentModel = mongoose.model("student",studentSchema)
connectDB()


async function addStud(s_name,s_email,s_grade,s_age,s_gender,s_subjects,s_address) {
          try {
                const data =await studentModel.insertOne({
                    name:s_name,
                    email:s_email,
                    grade:s_grade,
                    age:s_age,
                    gender:s_gender,
                    subjects:s_subjects,
                    address: s_address
                })

                console.log("data added sucessfully...");
                
          } catch (error) {
            console.log(error);
            
          }        
    
}


// addStud("vinayak","vinayak@gmail.com","A",20,"male","English","borivali");

async function getStud() {
    try {
        const data = await studentModel.find()
        console.log("data fetch");
        console.log(data);
        
        
    } catch (error) {
        console.log(error);
        
    }
}
// getStud()



async function updStud() {
    try {
        const data = await studentModel.updateOne({email:"vinayak@gmail.com"},{$set:{age:22}})
        console.log("data updated..");
        
        
        
    } catch (error) {
        console.log(error);
        
    }
}
// updStud()

async function delStud() {
    try {
        const data = await studentModel.deleteOne()
        console.log("data deleted...");
        
    } catch (error) {
        console.log(error);
        
    }
}

// delStud()






















