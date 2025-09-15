import React from "react";
import DishCard from "../DishCard";
import "./index.css";

export default function DishList({ dishes, selectedIds, toggleSelect }) {
  if(!dishes.length) return <div className="empty">🍽️ No dishes found.</div>;
  return (
    <div className="dish-list">
      {dishes.map(d => <DishCard key={d.id} dish={d} isSelected={selectedIds.has(d.id)} onToggle={() => toggleSelect(d.id)} />)}
    </div>
  );
}
