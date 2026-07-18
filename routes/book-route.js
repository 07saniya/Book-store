const express=require('express')
const { addNewBook,getAllBooks,getSingleBookbyId,updateBook ,deleteBook} = require('../controllers/book-controller')


const router = express.Router()


router.post('/add',addNewBook)
router.get('/getall',getAllBooks)
router.get('/get/:id',getSingleBookbyId)
router.put('/update/:id',updateBook)
router.delete('/delete/:id',deleteBook)


module.exports= router