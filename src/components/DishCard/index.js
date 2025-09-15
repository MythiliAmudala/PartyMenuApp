import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

export default function DishCard({ dish, isSelected, onToggle }) {
  // If dish.image is null, use category.image
  const imgSrc = dish.image || dish.category?.image;

  return (
    <div className={`dish-card ${isSelected ? "selected" : ""}`}>
      <div className="img-wrap">
        {imgSrc ? (
          <img src={imgSrc} alt={dish.name} />
        ) : (
          <div className="no-image">No Image</div>
        )}
      </div>
      <div className="info">
        <h3>{dish.name}</h3>
        <p>{dish.description}</p>
        <div className="actions">
          <button className="add-btn" onClick={() => onToggle(dish.id)}>
            {isSelected ? "Remove" : "Add"}
          </button>
          <Link className="ing-link" to={`/ingredient/${dish.id}`}>
            Ingredient
          </Link>
        </div>
      </div>
    </div>
  );
}
