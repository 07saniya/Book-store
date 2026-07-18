require ('dotenv').config()
const express= require ('express')
const connectDB = require('./database/db')
const router = require('./routes/book-route')

const app= express()
// connecting db

connectDB()


app.use(express.json())
app.use('/api/book',router)

const port = process.env.port
app.listen(port,()=>{
    console.log(`server is running on ${port}`)
})