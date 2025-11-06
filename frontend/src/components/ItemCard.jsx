import React from "react";
import API from "../api/api";

export default function ItemCard({ item, onStatusChange, onDelete }) {
  const handleToggle = async () => {
    try {
      const newStatus = item.status === "available" ? "exchanged" : "available";
      await API.put(`/items/${item._id}`, { status: newStatus });
      onStatusChange(item._id, newStatus);
    } catch (err) {
      console.error("Failed to update item status:", err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Delete "${item.name}" permanently?`)) {
      try {
        await API.delete(`/items/${item._id}`);
        onDelete(item._id);
      } catch (err) {
        console.error("Failed to delete item:", err);
      }
    }
  };

  const imageUrl =
    item.image && item.image.trim() !== ""
      ? item.image
      : "https://via.placeholder.com/300x200?text=No+Image";

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={imageUrl}
          alt={item.name}
          className="card-img-top"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{item.name}</h5>
          <p className="card-text mb-2">
            <strong>Condition:</strong> {item.condition} <br />
            <strong>Location:</strong> {item.location}
          </p>
          <p className="text-muted" style={{ fontSize: "0.9rem" }}>
            {item.description}
          </p>

          <span
            className={`badge mb-3 ${
              item.status === "available" ? "bg-success" : "bg-secondary"
            }`}
          >
            {item.status.toUpperCase()}
          </span>

          <div className="mt-auto d-flex justify-content-between">
            <button
              onClick={handleToggle}
              className={`btn btn-sm ${
                item.status === "available"
                  ? "btn-outline-secondary"
                  : "btn-outline-success"
              }`}
            >
              {item.status === "available"
                ? "Mark as Exchanged"
                : "Mark as Available"}
            </button>

            <button
              onClick={handleDelete}
              className="btn btn-sm btn-outline-danger"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
