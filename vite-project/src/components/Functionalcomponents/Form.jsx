
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

var Form = () => {
  const [username, setUsername] = useState(" ");
  const [email, setEmail] = useState(" ");
  const [password, setPassword] = useState(" ");
  const handleSignup = async(e) =>{
    e.preventDefault();
   const req =await axios.post("http://localhost:3001/signup",
    {username:username,
    email:email,
    password:password }) 
console.log(req)
console.log(req.data)
console.log(req.data.isSignup,req.data.message)
const isSignup=req.data.isSignup;
if(isSignup)
{
    alert(req.data.message)
    Navigate('/login')
}
else{
    alert("signup failed")
}}
  return (
    <div>
        <form onSubmit={handleSignup}>
      <label>Name:</label>
      <input
        type="text"
        id="username"
        name="username"
        onChange={(e) => setUsername(e.target.value)}
      ></input>
      <br></br>
      <label>Eamil</label>
      <input
        type="email"
        id="email"
        name="email"
        onChange={(e) => setEmail(e.target.value)}
      ></input>
      <br></br>
      <label>Password</label>
      <input
        type="Password"
        id="password"
        name="password"
        onChange={(e) => setPassword(e.target.value)}
      ></input>
      <br></br>
      <button>Submit</button>
      </form>
      <p>
        {" "}
        already have an account <Link to="/Register">login</Link>{" "}
      </p>
    </div>
  );
};
export default Form;
