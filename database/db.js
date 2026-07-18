const mongoose= require('mongoose')



const connectDB = async()=>
{
    try{
        await mongoose
        .connect('mongodb+srv://SanaKolhapure:s1a2n3a4@cluster0.u4s4vva.mongodb.net/Book-store')
        console.log("db is Connected")
        
    }
    catch(error){
        console.error('mongodb connection failed',error)
        process.exit(1)
    }
}

module.exports = connectDB