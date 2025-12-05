import React, { useState } from 'react';
import './App.css';
import Sidebar, { Machine } from './Sidebar';
import WhiteBoard from './WhiteBoard';
import RightPane from './RightPane';

const App: React.FC = () => {
  // date removed from center display per layout request

  const machines: Machine[] = [
    {
      id: '1',
      name: 'Machine',
      mills: [
        {
          id: 'm1',
          name: 'Mill 1',
          departments: [
            {
              id: 'd1',
              name: 'Department 1',
              processes: [
                { id: 'p1', name: 'Process 1' }
              ]
            }
          ]
        },
        {
          id: 'm2',
          name: 'Mill 2',
          departments: [
            {
              id: 'd2',
              name: 'Department 2',
              processes: [
                { id: 'p2', name: 'Process 2' }
              ]
            }
          ]
        },
        {
          id: 'm3',
          name: 'Mill 3',
          departments: [
            {
              id: 'd3',
              name: 'Department 3',
              processes: [
                { id: 'p3', name: 'Process 3' }
              ]
            }
          ]
        }
      ]
    }
  ];

  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  return (
    <div className="app-wrapper">
      <Sidebar machines={machines} collapsed={leftCollapsed} onToggleCollapse={() => setLeftCollapsed((s) => !s)} />
      <div className="app-container">
        <div className="app-content">
          <h1 className="app-title">Welcome To OMS OverView </h1>
          <div className="main-content-layout">
            <div className="whiteboard-section">
              <WhiteBoard />
            </div>
            <div className="rightpane-section">
              <RightPane />
            </div>
          </div>
        </div>
      </div>
      <aside className={"app-right" + (rightCollapsed ? ' collapsed' : '')}>
        <div className="kpi-header">
          KPI Section
          <button className="kpi-collapse-btn" onClick={() => setRightCollapsed((s) => !s)} aria-label="Toggle KPI panel">{rightCollapsed ? '◀' : '▶'}</button>
        </div>
        <div className="kpi-content">
          {/* KPI widgets or content go here */}
        </div>
      </aside>
    </div>
  );
};

export default App;
