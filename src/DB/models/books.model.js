import { db } from "../connectionDB.js";

export const bookCollection = async () => {
    await db.createCollection("books", {
        validator: {
            $jsonSchema:{
            bsonType:"object",
            required: ["title"],
            properties:{
                title:{
                    bsonType:"string",
                    minLength:1
                }
            }
        }
    }
  }
)}

export const bookModel = db.collection("books")