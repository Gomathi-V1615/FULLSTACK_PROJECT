import { useState } from "react"
function StateEx(){
    var [a,chanA] = useState(10);
    return(
        <section> 
            <h1>State Example</h1>
           <h2>state1 value a={a}</h2>
           <button onClick ={()=>chanA(a+1)}> Change character</button>

        </section>
    )
} export default StateEx;
