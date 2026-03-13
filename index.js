const express = require("express");
const app = express();
const path = require("path");
const database = require("./config/database.js");
const Users = require("./model/users.js");
const uploads = require("./utils/multer.js")  

app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

const port = 3000;

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));

app.use("/uploads", express.static("uploads"))

app.use(express.urlencoded());

database();      
app.get("/users", async (req, res) => {
  try {
    const users = await Users.find();
    res.render("home", { users });
  } catch (error) {
    console.log("Error occured during fetch data", error);
  }
});

app.post("/users", uploads.single("image"),  async (req, res) => {
  try {
    const { name, age, mobile, email } = req.body;
    const image = req.file.filename;
    await Users.create({
      name,
      age,
      mobile,
      email,
      image
    });
    res.redirect("/users");
    console.log("data created successfully");
  } catch (error) {
    console.log("Error occured during post data:", error);
  }
});

app.post("/users/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Users.findByIdAndDelete(id);
    console.log("User deleted successfully");
    res.redirect("/users");
  } catch (error) {
    console.log("Error occured during delete users", error);
  }
});

app.get("/edit/:id", async (req, res) => {
  try {


    const user =  await Users.findById(req.params.id);
    res.render("edit", {user});
    console.log("user get successfully")

  } catch (error) {
    console.log("Error occured during the get users", error);
  }
});

app.post("/users/update/:id", async(req,res) =>{
  try {
     const { name, age, mobile, email } = req.body;
     await Users.findByIdAndUpdate(req.params.id,{
      name,age,mobile, email
     })
     console.log("User update successfully")
     res.redirect("/users")
    
  } catch (error) {
    console.log("Error occured during the update users", error)
    
  }
})

app.listen(port, (err) => {
  if (err) {
    console.log("Error occured during server", err);
  }
  console.log("Your server is running on port ", port);
});
