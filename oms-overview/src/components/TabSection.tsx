import React, { useState } from 'react';
import { ListItem } from './RightPane';

const TABS = ['Logs', 'Events', 'Task', 'WP', 'MA', 'Links'] as const;
type TabKey = typeof TABS[number];

interface Props {
  events: ListItem[];
  tasks: ListItem[];
  wps: ListItem[];
}

const TabSection: React.FC<Props> = ({ events, tasks, wps }) => {
  const [active, setActive] = useState<TabKey>('Logs');

  const getDataForActive = (): ListItem[] => {
    switch (active) {
      case 'Events': return events;
      case 'Task': return tasks;
      case 'WP': return wps;
      default: return [];
    }
  };

  return (
    <div className="tab-section">
      {/* Tab buttons */}
      <div className="tab-row">
        {TABS.map((t) => (
          <button
            key={t}
            className={"tab" + (active === t ? ' tab-active' : '')}
            onClick={() => setActive(t)}
            aria-pressed={active === t}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="tab-content">
        <h3>{active} Data</h3>

        {/* Filter area */}
        <div className="filter-area">
          <input type="text" placeholder="Title" />
          <button>Search</button>
        </div>

        {/* Grid */}
        <div className="grid-area">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Mill</th>
                <th>Department</th>
              </tr>
            </thead>
            <tbody>
              {getDataForActive().length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center' }}>
                    No data yet
                  </td>
                </tr>
              ) : (
                getDataForActive().map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.title}</td>
                    <td>{item.startDate || '-'}</td>
                    <td>{item.createdAt || '-'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TabSection;
