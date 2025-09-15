import React, { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import CategoryTabs from "./components/CategoryTabs";
import DishList from "./components/DishList";
import IngredientDetail from "./components/IngredientDetail";
import dishes from "./data/dishesData";
import "./App.css";

const MEAL_TABS = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

function App() {
  const [activeTab, setActiveTab] = useState("MAIN COURSE");
  const [searchText, setSearchText] = useState("");
  const [veg, setVeg] = useState(true);
  const [nonVeg, setNonVeg] = useState(true);
  const [selectedIds, setSelectedIds] = useState(new Set());

  const filtered = useMemo(() => 
    dishes.filter(d => 
      d.mealType === activeTab &&
      ((veg && d.type === "VEG") || (nonVeg && d.type === "NON_VEG")) &&
      d.name.toLowerCase().includes(searchText.toLowerCase())
    ), [activeTab, veg, nonVeg, searchText]
  );

  const countsPerTab = useMemo(() => {
    const map = {};
    MEAL_TABS.forEach(t => map[t] = 0);
    dishes.forEach(d => { if(selectedIds.has(d.id)) map[d.mealType]++ });
    return map;
  }, [selectedIds]);

  const toggleSelect = id => setSelectedIds(prev => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  return (
    <div className="app">
      <CategoryTabs
        tabs={MEAL_TABS} active={activeTab} onTabChange={tab => { setActiveTab(tab); setSearchText(""); }}
        searchText={searchText} setSearchText={setSearchText}
        veg={veg} setVeg={setVeg} nonVeg={nonVeg} setNonVeg={setNonVeg}
        countsPerTab={countsPerTab}
      />
      <Routes>
        <Route path="/" element={<DishList dishes={filtered} selectedIds={selectedIds} toggleSelect={toggleSelect} />} />
        <Route path="/ingredient/:id" element={<IngredientDetail dishes={dishes} />} />
      </Routes>
      <footer className="app-footer">
        <div>Selected: <strong>{selectedIds.size}</strong></div>
        <button className="continue-btn" onClick={() => alert(`Continue pressed — ${selectedIds.size} items selected`)}>Continue</button>
      </footer>
    </div>
  );
}

export default App;
