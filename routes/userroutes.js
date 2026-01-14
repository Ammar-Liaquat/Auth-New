const express = require("express")
const { createuser, getuser, changepassword, loginuser, deluser} = require("../controllers/usercontrollers")
const router = express()
router.use(express.json())

router.post("/user", createuser)
router.get("/user", getuser)
router.post("/login", loginuser)
router.delete("/user/:id", deluser)
router.patch("/password", changepassword)


module.exports = router