import { useEffect, useState } from "react";

const Effect = () =>{
    const [fev,statusFev] = useState(true);
    const [feverStatus,updateFeverStatus] = useState();
    useEffect(() => {
    if (fev) {
        console.log(' i amtaking pills to cure fever')
      updateFeverStatus("Yes, I have fever 🤒");
    } else {
        console.log(" iam so good")
      updateFeverStatus("No, I am fine 😊");
    }
  }, [fev]);

  const updateStatus = () => {
    statusFev(!fev);
  };
    return (<>
        <h1>Use Effect Example</h1>
        <h2>Do you have Fever?</h2>
        <h1>{feverStatus}</h1>
        <button onClick={updateStatus}>Update Status</button>
    </>)
}
export default Effect;
