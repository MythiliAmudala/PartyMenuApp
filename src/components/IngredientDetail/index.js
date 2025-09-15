// src/components/IngredientDetail/index.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./index.css";

export default function IngredientDetail({ dishes }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const dish = dishes.find((d) => String(d.id) === String(id));

  if (!dish) return <p>Dish not found</p>;

  // Use fallback if dish.image is null
  const imgSrc = dish.image || dish.category?.image || "/fallback.png";

  // Mock ingredients if not available
  const ingredients = dish.ingredients || [
    { name: "Paneer", qty: "200g" },
    { name: "Onions", qty: "1 medium" },
    { name: "Capsicum", qty: "1 small" },
    { name: "Spices", qty: "As per taste" },
  ];

  return (
    <div className="ingredient-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="dish-header">
        <img src={imgSrc} alt={dish.name} className="dish-image" />
        <div className="dish-info">
          <h2>{dish.name}</h2>
          <p>{dish.description}</p>
        </div>
      </div>

      <h3>Ingredients</h3>
      <ul className="ingredient-list">
        {ingredients.map((ing, idx) => (
          <li key={idx}>
            <span className="ing-name">{ing.name}</span>
            <span className="ing-qty">{ing.qty}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
