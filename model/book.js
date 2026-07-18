const mongoose =require('mongoose')

const BooksSchema= new mongoose.Schema({
    title:
    {
        type:String,
        required:[true],
        trim:true,
        maxLength:[100]
    },
    author :
    {
       type:String,
        required:[true],
        trim:true 
    },
    year:{
        type:Number,
        required:[true],
        min:[1000],
        max:[new Date().getFullYear()]
    },
    createAt:{
        type:Date,
        defualt:Date.now()
    }
})

module.exports= mongoose.model('book',BooksSchema)