const book = require("../model/book")

const addNewBook = async (req, res) => {
    try {
        const newBook = req.body
        const newlyCreatedBook = await book.create(newBook)
        
        // Return the actual database document containing the new _id
        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: newlyCreatedBook
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Something went wrong, please try again'
        })
    }
}

const getAllBooks = async (req, res) => {
    try {
        const allBooks = await book.find({})
        if (allBooks?.length > 0) {
            res.status(200).json({
                success: true,
                message: 'List of books fetched successfully',
                data: allBooks
            })
        } else {
            res.status(404).json({
                success: false,
                message: 'No books found in collections'
            })
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Something went wrong! please try again'
        })
    }
}

const getSingleBookbyId = async (req, res) => {
    try {
        const getCurrentBookById = req.params.id
        const bookDetailbyId = await book.findById(getCurrentBookById)
        
        if (!bookDetailbyId) {
            return res.status(404).json({
                success: false,
                message: "Book with current id not found"
            })
        }
        res.status(200).json({
            success: true,
            data: bookDetailbyId
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

const updateBook = async (req, res) => {
    try {
        const updatedBookFromData = req.body
        const getCurrentBookbyId = req.params.id
        const updatedBook = await book.findByIdAndUpdate(
            getCurrentBookbyId,
            updatedBookFromData,
            { new: true }
        )
        
        // Added return statement to prevent app crash
        if (!updatedBook) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: updatedBook
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Something went wrong! please try again'
        })
    }
}

const deleteBook = async (req, res) => {
    try {
        const getCurrentId = req.params.id
        const deletedBook = await book.findByIdAndDelete(getCurrentId)

        // Added return statement to prevent app crash
        if (!deletedBook) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: deletedBook
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Something went wrong! please try again'
        })
    }
}

module.exports = {
    addNewBook,
    getAllBooks,
    getSingleBookbyId,
    updateBook,
    deleteBook
}
