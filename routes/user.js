const express =require("express")
const rootDir =require("../utils/pathutils")
 const user =express.Router();
 const path =require("path")


 user.get("/contact-us", (req, res, next) => {
   res.sendFile(path.join(rootDir,"views","add-home.html"));
 });


 user.post("/submit-form", (req, res, next) => {
   console.log( req.body);
   res.sendFile(path.join(rootDir, "views","Success.html"));
 });
 
module.exports=user;
