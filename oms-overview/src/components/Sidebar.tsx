import React, { useState } from 'react';

export interface Process {
  id: string;
  name: string;
}

export interface Department {
  id: string;
  name: string;
  processes: Process[];
}

export interface Mill {
  id: string;
  name: string;
  departments: Department[];
}

export interface Machine {
  id: string;
  name: string;
  mills: Mill[];
}

interface SidebarProps {
  machines: Machine[];
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ machines, collapsed = false, onToggleCollapse }) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['1']));

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expanded);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpanded(newExpanded);
  };

  return (
    <div className={"app-sidebar" + (collapsed ? ' collapsed' : '')}>
      <div className="sidebar-collapse-btn-wrapper">
        <button className="sidebar-collapse-btn" onClick={onToggleCollapse} aria-label="Toggle sidebar">
          {collapsed ? '▶' : '◀'}
        </button>
      </div>
      <div className="sidebar-header">Structure</div>
      {machines.map((machine) => (
        <div key={machine.id} className="sidebar-item">
          <div className="sidebar-item-content" onClick={() => toggleExpand(machine.id)}>
            <span className="sidebar-toggle">{expanded.has(machine.id) ? '▼' : '▶'}</span>
            <span className="sidebar-label">{machine.name}</span>
          </div>
          {expanded.has(machine.id) && (
            <div className="sidebar-children">
              {machine.mills.map((mill) => (
                <div key={mill.id} className="sidebar-item">
                  <div className="sidebar-item-content" onClick={() => toggleExpand(mill.id)}>
                    <span className="sidebar-toggle">{expanded.has(mill.id) ? '▼' : '▶'}</span>
                    <span className="sidebar-label">{mill.name}</span>
                  </div>
                  {expanded.has(mill.id) && (
                    <div className="sidebar-children">
                      {mill.departments.map((dept) => (
                        <div key={dept.id} className="sidebar-item">
                          <div className="sidebar-item-content" onClick={() => toggleExpand(dept.id)}>
                            <span className="sidebar-toggle">{expanded.has(dept.id) ? '▼' : '▶'}</span>
                            <span className="sidebar-label">{dept.name}</span>
                          </div>
                          {expanded.has(dept.id) && (
                            <div className="sidebar-children">
                              {dept.processes.map((proc) => (
                                <div key={proc.id} className="sidebar-item">
                                  <div className="sidebar-item-content">
                                    <span className="sidebar-toggle">•</span>
                                    <span className="sidebar-label">{proc.name}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
