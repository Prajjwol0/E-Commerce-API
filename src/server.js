require('dotenv').config()
const app=require('./app')
const connectDB=require('./config/db')



// call connectDB
connectDB()


const port=process.env.PORT || 3000
app.listen(port,()=>{
    console.log(`App is listening at port: ${port}`)
})