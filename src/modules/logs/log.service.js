import { logModel } from "../../DB/models/logs.model.js"

export const createLog = async(req,res,next) => {
    try {
        const log = await logModel.insertOne(req.body)
        res.status(201).json({message:"done", log})
    } catch (error) {
        res.status(400).json({message:"error", error:error.message})
    }
}

export const addLog = async (req,res,next) => {
    try {
        const log = await logModel.insertOne(req.body)
        res.status(201).json({message:"added", log})
    } catch (error) {
        res.status(400).json({message:"error", error:error.message})
    }
}