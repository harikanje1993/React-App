import React, { useState, useEffect } from 'react';
import { ListItem } from './RightPane';

interface EventFormData {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  category: string;   // ✅ renamed from type
  mill: string;
  department: string;
  process: string;
}

interface EventPageProps {
  onSave?: (item: ListItem) => void;
  onCancel?: () => void;
  initialData?: ListItem | null;
}

const EventPage: React.FC<EventPageProps> = ({ onSave, onCancel, initialData }) => {
  const [formData, setFormData] = useState<EventFormData>({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    category: '',
    mill: '',
    department: '',
    process: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: '',
        startDate: initialData.startDate,
        endDate: '',
        category: '',
        mill: '',
        department: '',
        process: '',
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Please enter a title');
      return;
    }
    const newItem: ListItem = {
      id: initialData?.id || Date.now().toString(),
      title: formData.title,
      type: 'event', // ✅ always 'event' for EventPage
      startDate: formData.startDate,
      createdAt: initialData?.createdAt || new Date().toISOString(),
    };
    if (onSave) {
      onSave(newItem);
    }
  };

  return (
    <div className="page-container event-page">
      <h3>{initialData ? 'Edit Event' : 'Create Event'}</h3>
      <form className="form-content" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter event title"
            />
          </div>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              <option value="maintenance">Maintenance</option>
              <option value="inspection">Inspection</option>
              <option value="alert">Alert</option>
            </select>
          </div>
        </div>

        {/* Dates */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Mill & Department */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="mill">Mill</label>
            <select id="mill" name="mill" value={formData.mill} onChange={handleChange}>
              <option value="">Select Mill</option>
              <option value="mill1">Mill 1</option>
              <option value="mill2">Mill 2</option>
              <option value="mill3">Mill 3</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select Department</option>
              <option value="dept1">Department 1</option>
              <option value="dept2">Department 2</option>
              <option value="dept3">Department 3</option>
            </select>
          </div>
        </div>

        {/* Process */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="process">Process</label>
            <select
              id="process"
              name="process"
              value={formData.process}
              onChange={handleChange}
            >
              <option value="">Select Process</option>
              <option value="process1">Process 1</option>
              <option value="process2">Process 2</option>
              <option value="process3">Process 3</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div className="form-group full-width">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter event description"
            rows={4}
          />
        </div>

        {/* Actions */}
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {initialData ? 'Update Event' : 'Save Event'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setFormData({
                title: '',
                description: '',
                startDate: '',
                endDate: '',
                category: '',
                mill: '',
                department: '',
                process: '',
              });
              if (onCancel) onCancel();
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventPage;
