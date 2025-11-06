import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const AddItem = () => {
  const [form, setForm] = useState({
    name: "",
    image: "",
    condition: "",
    location: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/items", form);
      alert("Item added successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to add item.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card shadow-sm p-4">
      <h3 className="mb-4 text-center">Add New Item</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Item Name</label>
          <input
            type="text"
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Image URL</label>
          <input
            type="url"
            className="form-control"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="Paste direct image link (ends with .jpg/.png)"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Condition</label>
          <select
            className="form-select"
            value={form.condition}
            onChange={(e) => setForm({ ...form, condition: e.target.value })}
            required
          >
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Used">Used</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Location</label>
          <input
            type="text"
            className="form-control"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="btn btn-success w-100"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Item"}
        </button>
      </form>
    </div>
  );
};

export default AddItem;
