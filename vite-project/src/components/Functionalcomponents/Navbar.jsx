import { Link } from "react-router-dom";
import '../Functionalcomponents/Navbar.css'

const Navbar = () => {
  return (
    <nav>
      <Link to = "/"><li>Home</li></Link>
      <Link to ="/class-comp "><li>LeaningReact</li></Link>
      <ol>
        <div>Hooks
        <Link to = "/use-state"><li>UseState</li></Link>
        <Link to = "/use-effect"><li>UseEffect</li></Link>
        <Link to = "/use-effect-api"><li>EffectWithAPI</li></Link>
        <Link to = "/use-ref"><li>Use-reference</li></Link>
      </div>
      
        </ol>
      <Link to ="/contact"><li>Contact</li></Link>
      <Link to= "/register"> <li>Login</li></Link>
    </nav>
  );
};
export default Navbar