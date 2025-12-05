import React from 'react';
import TabSection from './TabSection';

const WhiteBoard: React.FC = () => {
  return (
    <div className="whiteboard">
      <h2 className="whiteboard-title">White Board</h2>
      <TabSection events={[]} tasks={[]} wps={[]} />
    </div>
  );
};

export default WhiteBoard;
