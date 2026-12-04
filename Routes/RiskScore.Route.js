const express = require("express");
const router = express.Router();
const {PostRiskScore,GetRiskScore} = require('../controller/TestRiskScore.controller.js');
const {RiskMiddleware} = require('../Middleware/riskScore.middleware.js');


router.post("/RiskScore",RiskMiddleware,PostRiskScore);
router.get('/RiskScore',RiskMiddleware,GetRiskScore);


module.exports = router