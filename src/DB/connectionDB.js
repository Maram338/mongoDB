import {BSONType, MongoClient}  from 'mongodb';
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
export const db = client.db("mongoAssignment");

export const checkConnectionDB = async () => {
    try {
        await client.connect();
        console.log("DB connected successfully");
    } catch (error) {
        console.log("failed to connect to DB", error);
    }
}
