/*import { useState,useEffect } from "react";
import { Button } from "./ui/button";


function Counter(){
    const [count,setcount]=useState(0);
    function increase(){
        setcount(count+1);

    }
    function decrease(){
        setcount(count-1);
    }
    useEffect(()=>{
        console.log("count updated");
    },[count])
    return(
        <>
        <h3>Counter app</h3>
        <p>{count}</p>
        <Button OnClick={increase}>Increase</Button>
        <Button OnDoubleClick={decrease}>Decrease</Button>

        </>


    )
}
export default Counter*/
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

function Counter() {

    const [count, setCount] = useState(0);

    function increase() {
        setCount(count + 1);
    }

    function decrease() {
        setCount(count - 1);
    }

    useEffect(() => {
        console.log("Count updated:", count);
    }, [count]);

    return (
        <div className="flex flex-col items-center gap-4 p-6">

            <h3 className="text-xl font-bold">
                Counter App
            </h3>

            <p className="text-3xl font-bold text-blue-600">
                {count}
            </p>

            <div className="flex gap-3">

                <Button onClick={increase}>
                    Increase
                </Button>

                <Button onClick={decrease}>
                    Decrease
                </Button>

            </div>

        </div>
    );
}

export default Counter;