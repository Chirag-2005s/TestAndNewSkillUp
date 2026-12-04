const express = require("express");
const router = express.Router();
const {RegisterUser,GetUserData,LoginUser} = require("../controller/user.controller.js");
const {RegisterMiddleware,loginMiidleware} = require("../Middleware/User.middleware.js");
const {AuthMiddleware} = require('../Middleware/auth.middleware.js');



router.post("/Register",RegisterMiddleware,RegisterUser);
router.get("/RegisterUser", AuthMiddleware,GetUserData);
router.post("/Login",loginMiidleware,LoginUser);

module.exports = router;