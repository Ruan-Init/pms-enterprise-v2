"use client";
// Global store for CRUD data - shared across all pages via context
import React, { createContext, useContext, useState, useCallback } from "react";
import { Company, Employee, mockCompanies, mockEmployees } from "./data";

interface StoreContextType {
  companies: Company[];
  employees: Employee[];
  addCompany: (c: Omit<Company, "id" | "createdAt">) => void;
  updateCompany: (id: string, c: Partial<Company>) => void;
  deleteCompany: (id: string) => void;
  addEmployee: (e: Omit<Employee, "id" | "createdAt">) => void;
  updateEmployee: (id: string, e: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [companies, setCompanies] = useState<Company[]>(mockCompanies);
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);

  const addCompany = useCallback((c: Omit<Company, "id" | "createdAt">) => {
    setCompanies(prev => [{
      ...c, id: `c-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0]
    }, ...prev]);
  }, []);

  const updateCompany = useCallback((id: string, c: Partial<Company>) => {
    setCompanies(prev => prev.map(x => x.id === id ? { ...x, ...c } : x));
  }, []);

  const deleteCompany = useCallback((id: string) => {
    setCompanies(prev => prev.filter(x => x.id !== id));
    setEmployees(prev => prev.filter(x => x.companyId !== id));
  }, []);

  const addEmployee = useCallback((e: Omit<Employee, "id" | "createdAt">) => {
    setEmployees(prev => [{
      ...e, id: `e-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0]
    }, ...prev]);
  }, []);

  const updateEmployee = useCallback((id: string, e: Partial<Employee>) => {
    setEmployees(prev => prev.map(x => x.id === id ? { ...x, ...e } : x));
  }, []);

  const deleteEmployee = useCallback((id: string) => {
    setEmployees(prev => prev.filter(x => x.id !== id));
  }, []);

  return (
    <StoreContext.Provider value={{
      companies, employees,
      addCompany, updateCompany, deleteCompany,
      addEmployee, updateEmployee, deleteEmployee,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
