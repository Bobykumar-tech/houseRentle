
const express = require("express");
const { METHODS } = require("http");
const mongoose = require("mongoose");
const path = require("path");
const multer = require("multer");
const { start } = require("repl");

const port = 4000;  


const app = express();
app.use(express.static(__dirname))
app.use(express.urlencoded({extended:true}))

app.set('view engine','ejs');
app.set('views',path.resolve('./views'));


mongoose.connect("mongodb://127.0.0.1:27017/students");
const db = mongoose.connection
db.once("open",()=>{
    console.log("mongodb connection successful");
})
const signUpschema = new mongoose.Schema({
    username:String,
    email:String,
    date:String,
    passward:String,

});
const cardSchema = new mongoose.Schema({
    username:String,
    location:String,
    size: String,
    rent:String,
    contact:Number,
    email:String,
    image: String,

});
const registeredUsers = mongoose.model("stored",signUpschema);
const cardData =mongoose. model("newHome",cardSchema);
 
const storage = multer.diskStorage({
    destination: function(req, res, cb) {
        return cb (null, "./image");
    },
    filename: function (req, file, cb){
        return cb(null, `${file.originalname}`);
    },
});

const upload = multer({storage});

app.get('/',async (req,res)=>{
    let data = await cardData.find({});
    let s = 6;
   return res.render("project",{
    startData:data,
    len:s,
   })
});
app.listen(port,()=>{
    console.log("server started")
})
app.get("/home",async (req,res)=>{
    let data = await cardData.find({});
    let s = 6;
   return res.render("project",{
    startData:data,
    len:s
   })
});
app.get("/explore",async (req,res)=>{
    let data = await cardData.find({});
    let s = data.length;
   return res.render("project",{
    startData:data,
    len:s
   })
});
    app.get('/signIn',(req,res)=>{
    return res.render("signIn");
});
 app.get('/addHome',(req,res)=>{
    return res.render("newHome");
});
app.post("/addHome", upload.single("photo"), async (req,res)=>{
    const newHome = new cardData({
         username: req.body.Username,
         location: req.body.location,
         size: req.body.size,
         rent: req.body.rent,
         contact: req.body.contact,
         email: req.body.email,
         image: req.file.path
    });
     await newHome.save();
     const data = await cardData.find({});
      const clientName =req.body.Username ;
      const clientId = req.body.email;
     return res.render("signData",{
         Name:clientName,
        Id:clientId,
        card:data,
     });
       
});

app.post("/search", async (req,res)=>{
    let search = await cardData.find({});
    let search1 = search.map((val)=>{
        return val;
    });
    let s1=req.body.locate;
    return res.render("search",{
      searchvalue: search1,
      p:s1,
    });

});

   app.post("/post", async (req,res)=>{
        const user1 = await registeredUsers.findOne({passward:req.body.passward, username:req.body.Username})
        if(user1 ){
                const clientName = user1.username;
                const clientId = user1.email;
                const data = await cardData.find({});
                return res.render("signData",{
                   Name:clientName,
                   Id:clientId,
                   card:data,
                });      
        }
        else{
            return res.render("signIn");
        }
       
         });

    app.get('/signUp',(req,res)=>{
    return res.render("signUp");
});
  app.post("/post1", async (req,res)=>{

    const user = new registeredUsers({
        username: req.body.Username,
        email: req.body.email,
        date: req.body.date,
        passward: req.body.passward,
    });
    await user.save();
   let data = await cardData.find({});
   let s = 6;
    return res.render("project",{
    startData:data,
    len:s
   });
    
   })
    app.get('/about',(req,res)=>{
    return res.render("about");
});