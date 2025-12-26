import {Router} from "express"
import { createtask } from "../controller/task.controller.js"

const taskrouter=Router()

taskrouter.post("/create",createtask)

export default taskrouter