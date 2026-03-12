const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadResume } = require("../controllers/resumeController");

const storage = multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,"uploads/resumes");
  },
  filename:(req,file,cb)=>{
    cb(null,Date.now()+"-"+file.originalname);
  }
});

const upload = multer({
 storage,
 fileFilter:(req,file,cb)=>{
   if(file.mimetype !== "application/pdf"){
     return cb(new Error("Only PDF allowed"));
   }
   cb(null,true);
 },
 limits:{
  fileSize:5*1024*1024
 }
});

router.post("/upload",upload.single("resume"),uploadResume);

module.exports = router;