import { Router } from "express";
import * as LS from "./log.service.js"
const logRouter = Router();

logRouter.post("/capped", LS.createLog)
logRouter.post("/", LS.addLog)

export default logRouter;