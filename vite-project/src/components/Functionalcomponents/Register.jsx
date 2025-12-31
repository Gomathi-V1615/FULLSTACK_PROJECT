import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
var Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(" ");
  const navigate = useNavigate();
  const handleLogin = async(e) => {
    e.preventDefault();
    const req = await axios.post("http://localhost:3001/login", {
      email: email,
      password: password, });
      console.log(req)
       console.log(req.data)
       console.log(req.data.islogin,req.data.message)
       const isLogin = req.data.islogin
       const message = req.data.message 
    if(isLogin)
{
    alert(message)
    navigate('/')
}
else{
    alert(message)
}   
  };
  return (
    <div>
      <form onSubmit={handleLogin}>
        <label>EmailID:</label>
        <input
          type="email"
          id="email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
        ></input>
        <br></br>
        <br></br>
        <label>Password</label>
        <input type="Password"
        id="password"
        name="password"
        onChange={(e) => setPassword(e.target.value)}></input>
        <br></br>
        <br></br>
        <button>Submit</button>
      </form>

      <p>
        {" "}
        Don't have an account? <Link to="/form">Register here</Link>{" "}
      </p>
    </div>
  );
};
export default Register;
