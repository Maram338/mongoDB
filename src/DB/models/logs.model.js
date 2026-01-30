import { db } from "../connectionDB.js";

export const logCollection = async () => {
    await db.createCollection("logs",{
        capped:true,
        size:1048576
    })
}

export const logModel = db.collection("logs")