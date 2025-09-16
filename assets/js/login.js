
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const port = 3000;

const app = express();
app.use(express.static(__dirname));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


mongoose.connect('mongodb://127.0.0.1:27017/RestorentWeb')
const db = mongoose.connection;
db.once('open',()=>{
 console.log("successful");

})

const userSchema= new mongoose.Schema({
  username:String,
  password:String
})

const User = mongoose.model("data",userSchema);



app.get('/',(req,res)=>{
 res.sendFile(path.join(__dirname, '..', '..', 'components', 'login.html'));

})

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const newLogin = new User({ username, password });
    await newLogin.save();
    res.json({ message: 'Login Successful' });
  } catch (err) {
    res.status(500).json({ message: 'Error storing login data' });
  }
});





app.listen(port, () => console.log(`Server running on http://localhost:${port}`));