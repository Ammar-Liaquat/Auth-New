const express = require("express")
const {changepassword} = require("../controllers/editcontrollers")
const router = express()
router.use(express.json())

router.patch("/")

