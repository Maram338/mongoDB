import authorModel from "../../DB/models/authors.model.js";

export const createAuthor = async (req,res,next) => {
    try {
        const {name, nationality} = req.body;
        const author = await authorModel.insertOne({name, nationality});
        res.status(201).json({message:"done", author})
    } catch (error) {
        res.status(400).json({message:"error", error:error.message})
    }
}