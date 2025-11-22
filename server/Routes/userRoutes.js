const userController = require("../Controllers/userController");
const express = require("express");
const router = express.Router();

router.post("/register",userController.userRegister);
router.post("/login",userController.userLogin);

module.exports=router;