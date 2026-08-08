import { useEffect, useState } from "react";
import axios from "axios";

interface Item {
  id: number;
  name: string;
  description: string;
}

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const loadItems = async () => {
    const response = await api.get<Item[]>("/items");
    setItems(response.data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = { name, description };

    if (editingId === null) {
      await api.post("/items", payload);
    } else {
      await api.put(`/items/${editingId}`, payload);
    }

    await loadItems();
    resetForm();
  };

  const handleEdit = (item: Item) => {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
  };

  const handleDelete = async (id: number) => {
    await api.delete(`/items/${id}`);
    await loadItems();
  };

  return (
    <div className="app-container">
      <h1>React Axios CRUD</h1>

      <form onSubmit={handleSubmit} className="item-form">
        <div className="form-field">
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label>Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button type="submit">
          {editingId === null ? "Create" : "Update"}
        </button>
        {editingId !== null && (
          <button type="button" onClick={resetForm} className="cancel-button">
            Cancel
          </button>
        )}
      </form>

      <div className="item-list">
        {items.map((item) => (
          <div key={item.id} className="item-card">
            <div>
              <strong>{item.name}</strong>
              <p>{item.description}</p>
            </div>
            <div className="actions">
              <button onClick={() => handleEdit(item)}>Edit</button>
              <button
                onClick={() => handleDelete(item.id)}
                className="delete-button"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
