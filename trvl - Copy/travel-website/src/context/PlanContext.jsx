import React, { createContext, useContext, useState, useEffect } from "react";

const PlanContext = createContext(null);

export function PlanProvider({ children }) {
  const [plans, setPlans] = useState(() => {
    const savedPlans = localStorage.getItem("plans");
    return savedPlans ? JSON.parse(savedPlans) : [];
  });

  useEffect(() => {
    localStorage.setItem("plans", JSON.stringify(plans));
  }, [plans]);

  const addPlan = (item) => {
    setPlans((prev) => [...prev, item]);
  };

  const removePlan = (indexToRemove) => {
    setPlans((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  return (
    <PlanContext.Provider value={{ plans, addPlan, removePlan }}>
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error("usePlan must be used inside PlanProvider");
  }
  return context;
}
