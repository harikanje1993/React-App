import React from "react";

const ParentToChildData = () => {
  const title = "Hello from Parent";

  return (
    <div>
      <h2>Parent to Child</h2>
      <Child title={title} />
    </div>
  );
};

const Child = ({ title }) => {
  return <div>Child received: {title}</div>;
};

export default ParentToChildData;
