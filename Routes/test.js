const express = require("express");
const router = express.Router();

const { User,User_All } = require("../controller/testData");

router.get("/User", User);
// router.get("/User", User_All);

module.exports = router;