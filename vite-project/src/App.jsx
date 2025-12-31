import ClassComp from "./components/ClassComponents/classcomponent";
import FunctionalComponentEg from "./components/Functionalcomponents/FunctionalComponentsEg";
import Propers from "./components/Functionalcomponents/Propers";
import StateEx from "./components/Hooks/State";
import Navbar from "./components/Functionalcomponents/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Hooks/Home";
import Form from "./components/Functionalcomponents/Form";
import Contact from "./components/Hooks/Contact";
import Register from "./components/Functionalcomponents/Register";
import Effect from "./components/Hooks/Effect";
import Ref from "./components/Hooks/Ref";
import EffectWithAPI from "./components/Hooks/EffectwithAPI";
function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/class-comp" element={<ClassComp />}></Route>
          <Route path="/Func-comp" element={<FunctionalComponentEg />}></Route>
          <Route path="/contact" element={<Contact/>}></Route>
          <Route path="/form" element={<Form/>}></Route>
          <Route path="/register" element={<Register/>}></Route>
          <Route path="/use-state" element={<StateEx/>}></Route>
          <Route path="/use-effect" element={<Effect/>}></Route>
          <Route path="/use-effect-api" element={<EffectWithAPI/>}></Route>
           <Route path="/use-ref" element={<Ref/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
