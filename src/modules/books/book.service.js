import { bookModel } from "../../DB/models/books.model.js"

export const createBook = async(req,res,next) => {
    try {
        const book = await bookModel.insertOne(req.body);
        res.status(201).json({message:"done", book})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const createBookIndex = async (req,res,next) => {
    try {
        const book = await bookModel.createIndex({title:1})
        res.status(201).json({message:"created", book})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const addBook = async (req,res,next) => {
    try {
        const {title, author, year, genres} = req.body
        const book = await bookModel.insertOne({title,author,year,genres})
        res.status(201).json({message:"book added", book})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const addManyBooks = async(req,res,next) => {
    try {
        const books = await bookModel.insertMany(req.body)
        res.status(201).json({message:"added", books})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const updateBook = async(req,res,next) => {
    try {
        const {title,year} = req.body
        const book = await bookModel.updateOne(
            {title:title},
            {$set:{year:2022}}
        )
        res.status(201).json("updated", book)
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const findBook = async (req,res,next) => {
    try {
        const { title } = req.query
        const book = await bookModel.findOne({title:title})
        if(!book){
            res.status(404).json({message:"book not found"})
        }
        res.status(200).json({message:"done", book})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const getBookYear = async (req,res,next) => {
    try {
        const {from, to} = req.query
        const books = await bookModel.find({
            year:{
                $gte:Number(from),
                $lte:Number(to)
            }
        }).toArray()
        res.status(200).json({message:"done",books})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message}) 
    }
}

export const getBookGenre = async (req,res,next) => {
    try {
        const {genres} = req.query
        const books = await bookModel.find({genres:genres}).toArray()
        res.status(200).json({message:"done", books})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const skipBooks = async (req,res,next) => {
    try {
        const books = await bookModel.find().sort({year:-1}).skip(2).limit(3).toArray()
        res.status(200).json({message:"done",books})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const findYearType = async(req,res,next) =>{
    try {
        const books = await bookModel.find({year:{$type:"int"}}).toArray()
        res.status(200).json({message:"done", books})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const excludeGenre = async (req,res,next) =>{
    try {
        const books = await bookModel.find({
            genres: {
                $nin: ["horror", "science fiction"]
            }
        }).toArray()
        res.status(200).json({message:"done", books})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const deleteBooks = async (req,res,next) => {
    try {
        const books = await bookModel.deleteMany({
            year: {$lt: Number(req.query.year)}
        })
        res.status(200).json({message:"deleted", books})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const aggregateBooks = async (req,res,next) => {
    try {
        const pipeline = [
            {$match: {year: {$gt: 2000}}},
            {$sort:{year:-1}}
        ]
        const books = await bookModel.aggregate(pipeline).toArray()
        res.status(200).json({message:"done",books})
    } catch (error) {
       res.status(500).json({message:"error", error:error.message}) 
    }
}

export const bookProjection = async (req,res,next) => {
    try {
        const pipeline = [
            {$match: {year:{$gt:2000}}},
            {
                $project:{
                    _id:0,
                    title:1,
                    author:1,
                    year:1
                }
            }
        ]
        const books = await bookModel.aggregate(pipeline).toArray()
        res.status(200).json({message:"done", books})
    } catch (error) {
     res.status(500).json({message:"error", error:error.message})   
    }
}

export const unwindGenres = async (req,res,next) => {
    try {
        const pipeline = [
            {$unwind:"$genres"}
        ]
        const book = await bookModel.aggregate(pipeline).toArray()
        res.status(200).json({message:"done",book})
    } catch (error) {
        res.status(500).json({message:"error", error:error.message})
    }
}

export const joinLogs = async (req,res,next) => {
    try {
        const pipeline = [{
            $lookup: {
                from:"logs",
                localField:"_id",
                foreignField:"book_id",
                as: "bookLogs"
            }
        }]
        const booksAndLogs = await bookModel.aggregate(pipeline).toArray()
        res.status(200).json({message:"done",booksAndLogs})
    } catch (error) {
       res.status(500).json({message:"error", error:error.message}) 
    }
}