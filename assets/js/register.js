
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require('path');

const app = express();


app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


mongoose.connect("mongodb://127.0.0.1:27017/RestorentWeb") 
 


const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
});


const User = mongoose.model("sign", userSchema);

app.get('/',(req,res)=>{
 res.sendFile(path.join(__dirname, '..', '..', 'components', 'sign.html'));

})

app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const newUser = new User({
      username,
      email,
      password,
    });

    await newUser.save();
    res.send("User registered successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error registering user.");
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
