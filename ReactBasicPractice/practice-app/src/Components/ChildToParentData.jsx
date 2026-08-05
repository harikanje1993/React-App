import React, { useState } from "react";

const Child = ({ onSend }) => {
  return (
    <button onClick={() => onSend("Hello parent!")}>Send to parent</button>
  );
};

const ChildToParentData = () => {
  const [message, setMessage] = useState("Waiting for message from child");

  return (
    <div>
      <h2>Child to Parent</h2>
      <Child onSend={setMessage} />
      <div>Parent got: {message}</div>
    </div>
  );
};

export default ChildToParentData;
