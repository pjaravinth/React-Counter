import React, { useState } from "react";
import "./Counter.css";

function Counter() {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    };

    const handleDecrement = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    const handleReset = () => {
        setCount(0);
    };

    return (
        <div>
            <div className="countainer_img">
                <img src="https://picsum.photos/id/57/2448/3264" alt="Counter App Previe" />
            </div>



            <div className="container">
                <h1>Counter Application Form</h1>

                <div className="counter-box">
                    <h2>{count}</h2>

                    {count === 0 && (
                        <p className="message">Minimum limit reached</p>
                    )}

                    <div className="button-group">
                        <button onClick={handleIncrement}>Increment</button>
                        <button onClick={handleDecrement}>Decrement</button>
                        <button onClick={handleReset}>Reset</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Counter;