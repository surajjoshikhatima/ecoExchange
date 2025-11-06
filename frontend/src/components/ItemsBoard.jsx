import React, { useEffect, useState } from "react";
import API from "../api/api";
import ItemCard from "./ItemCard";

export default function ItemsBoard() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchItems() {
    try {
      setLoading(true);
      const res = await API.get(`/items?q=${search}`);
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching items:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, [search]);

  const handleStatusChange = (id, newStatus) => {
    setItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4 mt-3">
        <h3 className="fw-bold m-0">Community Items</h3>
        <input
          type="text"
          className="form-control w-50"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {!loading && (
        <>
          {items.length === 0 ? (
            <p className="text-center text-muted">No items found.</p>
          ) : (
            <div className="row">
              {items.map((it) => (
                <ItemCard
                  key={it._id}
                  item={it}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
