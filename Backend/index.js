const express = require("express");
const mdb = require("mongoose");
const Signup = require("./models/signupSchema");
const cors = require("cors")
const app = express();
app.use(express.json());
app.use(cors())
mdb
  .connect("mongodb://localhost:27017/VCETDB")
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.log("MongoDB not connected ", err);
  });
app.get("/", (request, response) => {
  response.send("Welcome You All");
});
app.get("/json", (request, response) => {
  response.json({ message: "VCET college" });
});
app.get("/static", (request, response) => {
  response.sendFile("D:\\FSWD\\Backend\\index.html");
});
app.post("/signup", (request, response) => {
  console.log(request.body);
  const { username, email, password } = request.body;
  console.log(username, email, password);
  const newUSer = new Signup({
    username: username,
    email: email,
    password: password,
  });
  newUSer.save();
  response.json({ message: "Signup successful", isSignup: true });
});
app.post("/login", async(request, response) => {
  const { email, password } = request.body;

  console.log(email, password);
  const existingUser = await Signup.findOne({email:email})
  if(existingUser){
      if(existingUser.password === password)
      {
        response.json({"message":"login successful", "islogin":true})
      }
else{
    response.json({"message":"invalid password", "islogin":false})
}
  }
  else{
    response.json({"message":"user not found", "islogin":false})
  }
  
});
app.listen(3001, () => {
  console.log(" Backend server started successfully");
});
