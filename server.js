
const express =require("express")
const home =require('./routes/home')
const user =require('./routes/user')
 const path = require("path");
 const rootDir =require("./utils/pathutils")
const app =express()



app.use((req,res,next)=>{
  console.log(req.url, req.method);
  next();
})

app.use(express.urlencoded())   
app.use(home)
app.use(user)

app.use((req,res,next)=>{
  res.status(404).sendFile(path.join(rootDir,"views","404.html"));
})


app.listen(4000 ,()=>{
  console.log(`Server running on address http://localhost:4000`);
})