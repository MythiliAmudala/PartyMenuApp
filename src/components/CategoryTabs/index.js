import React from "react";
import "./index.css";

const CategoryTabs = ({
  tabs,
  active,
  onTabChange,
  searchText,
  setSearchText,
  veg,
  setVeg,
  nonVeg,
  setNonVeg,
  countsPerTab,
}) => {
  return (
    <header className="cat-header">
      <div className="header-top">
        <h1 className="title">🍽️ Party Menu</h1>
        <input
          className="search"
          type="text"
          placeholder={`Search in ${active}`}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div className="filters">
        <label className="filter-option">
          <input
            type="checkbox"
            checked={veg}
            onChange={(e) => setVeg(e.target.checked)}
          />
          <span className="veg-label">Veg</span>
        </label>

        <label className="filter-option">
          <input
            type="checkbox"
            checked={nonVeg}
            onChange={(e) => setNonVeg(e.target.checked)}
          />
          <span className="nonveg-label">Non-Veg</span>
        </label>
      </div>

      <nav className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${tab === active ? "active" : ""}`}
            onClick={() => onTabChange(tab)}
          >
            {tab} <span className="count">{countsPerTab[tab] || 0}</span>
          </button>
        ))}
      </nav>
    </header>
  );
};

export default CategoryTabs;
