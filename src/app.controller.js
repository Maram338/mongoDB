import express from "express"
import { checkConnectionDB} from "./DB/connectionDB.js";
import bookRouter from "./modules/books/book.controller.js";
import authorRouter from "./modules/authors/author.controller.js";
import logRouter from "./modules/logs/log.controller.js";
import { logCollection } from "./DB/models/logs.model.js";
import { bookCollection } from "./DB/models/books.model.js";
const app = express();
const port = 3000;

const bootstrap = () => {
    app.use(express.json());
    app.get("/", (req,res,next)=>{res.send("welcome")})
    checkConnectionDB()
    app.use("/books", bookRouter)
    app.use("/authors", authorRouter);
    app.use("/logs", logRouter)


    bookCollection()
    logCollection()
    app.get("{/*demo}", (req,res,next) => {
        res.status(404).json({message:`url ${req.originalUrl} not found`})
    })
    app.listen(port, console.log(`server is running on port ${port}`))
}

export default bootstrap