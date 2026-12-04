const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
const fs = require("fs");
const status = require('express-status-monitor');
const ConnectDataBase = require('./DB/connectDB.js');
const ProductDataRoute = require('./Routes/productData.route.js')
const UserRouter = require("./Routes/user.route.js");
const limiter = require('./Components/RateLimit.js');
const client = require("prom-client");
const RiskScoreTest = require('./Routes/RiskScore.Route.js');
// const eventEmitter = require('./Modules/Event.js');
const EventEmitter = require('events');
const eventEmitter = new EventEmitter();
const multer = require("multer");

const testRouter = require("./Routes/test.js");
const { register } = require("module");

app.use(status());
// app.use(limiter);
app.use(express.json());

ConnectDataBase();
dotenv.config();

app.use(cors());

let count = 0;

eventEmitter.on("event called",()=>{ 
    count++;
    console.log(`Event called ${count} times`);
})

app.get("/api",(req,res)=>{
    res.json({message:`API is running`});
    eventEmitter.emit("event called");
});


const collectDefaultMetrics = client.collectDefaultMetrics;

collectDefaultMetrics({register: client.register});

app.get("/metrics",async(req,res)=>{
    res.setHeader("Content-Type",client.register.contentType);

    const metrics = await client.register.metrics();
    res.send(metrics);
})


 
app.use('/api',testRouter);
app.use('/api',ProductDataRoute,limiter);
app.use("/api",UserRouter);
app.use("/api",RiskScoreTest);


app.get("/read-file",(req, res)=>{
    setTimeout(()=>{
        fs.writeFile("Hello.txt","Hello I am chirag.",(err)=>{
    if(err){
        res.status(400).json(`Error in writing file : ${err}`);
    }

    res.status(200).json(`New File Created...!`);
})
    },5000);
});

app.set("view engine","ejs");

app.get("/",(req,res)=>{
    return res.render("home");
})


const storage = multer.diskStorage({
    destination : function(req,file, cb){
        cb(null,"uploads");
    },
    filename : function(req,file,cb){
        cb(null,Date.now()+"-"+file.originalname);
    }
})

const upload = multer({storage});

app.post("/uploads",upload.single("profile"),(req,res)=>{

    console.log(req.file);

    return res.status(200).json({
        message:"File Uploaded Successfully",
        file:req.file
    });
    
})



PORT = process.env.PORT || 2000;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});