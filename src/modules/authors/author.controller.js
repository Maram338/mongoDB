import { Router } from "express"
import * as AS from "./author.service.js"
const authorRouter = Router();

authorRouter.post ("/", AS.createAuthor)

export default authorRouter