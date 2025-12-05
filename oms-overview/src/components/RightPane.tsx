import React, { useState } from 'react';
import EventPage from './EventPage';
import TaskPage from './TaskPage';
import WorkPackagePage from './WorkPackagePage';

export type PageType = 'event' | 'task' | 'wp' | null;

export interface ListItem {
  id: string;
  title: string;
  type: string;
  startDate: string;
  createdAt: string;
}

const RightPane: React.FC = () => {
  const [showOptions, setShowOptions] = useState(false);
  const [selectedPage, setSelectedPage] = useState<PageType>(null);
  const [editingItem, setEditingItem] = useState<ListItem | null>(null);

  const handleCreateClick = () => {
    setShowOptions(true);
    setSelectedPage(null);
    setEditingItem(null);
  };

  const handleEntitySelect = (type: PageType) => {
    setSelectedPage(type);
    setShowOptions(false);
    setEditingItem(null);
  };

  const handleSaveItem = (item: ListItem) => {
    console.log('Saved item:', item);
    setSelectedPage(null); // go back after save
  };

  const renderPage = () => {
    switch (selectedPage) {
      case 'event':
        return (
          <div className="page-view">
            <button onClick={() => setSelectedPage(null)}>← Back</button>
            <EventPage
              onSave={handleSaveItem}
              onCancel={() => setSelectedPage(null)}
              initialData={editingItem}
            />
          </div>
        );
      case 'task':
        return (
          <div className="page-view">
            <button onClick={() => setSelectedPage(null)}>← Back</button>
            <TaskPage
              onSave={handleSaveItem}
              onCancel={() => setSelectedPage(null)}
              initialData={editingItem}
            />
          </div>
        );
      case 'wp':
        return (
          <div className="page-view">
            <button onClick={() => setSelectedPage(null)}>← Back</button>
            <WorkPackagePage
              onSave={handleSaveItem}
              onCancel={() => setSelectedPage(null)}
              initialData={editingItem}
            />
          </div>
        );
      default:
        return (
          <>
            <button className="btn-create" onClick={handleCreateClick}>
              + Create
            </button>
            {showOptions && (
              <div className="button-pane">
                <button onClick={() => handleEntitySelect('event')}>Event</button>
                <button onClick={() => handleEntitySelect('task')}>Task</button>
                <button onClick={() => handleEntitySelect('wp')}>WP</button>
              </div>
            )}
          </>
        );
    }
  };

  return <div className="right-pane">{renderPage()}</div>;
};

export default RightPane;
