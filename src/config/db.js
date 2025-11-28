
// To connect mongodb
const mongoose =require('mongoose')

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.CONNECTION_STRING)
        console.log("MongoDB Connected!!");
    } catch (error) {
        console.log("Error while connecting MongoDB")
    }
};

module.exports=connectDB;