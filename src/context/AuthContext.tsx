import React, { createContext, useContext, useState, useEffect } from "react";

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  lastLogin: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  employee: Employee | null;
  login: (email: string, employeeId: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check localStorage on mount
    const savedAuth = localStorage.getItem("portsync_auth");
    const savedEmployee = localStorage.getItem("portsync_employee");
    
    if (savedAuth === "true" && savedEmployee) {
      setIsAuthenticated(true);
      setEmployee(JSON.parse(savedEmployee));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, employeeId: string): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Simple demo validation
    const mockEmployee: Employee = {
      id: employeeId || "EMP-2026-948",
      name: "Alex Mercer",
      email: email || "a.mercer@portsync.com",
      role: "Yard Operations Officer",
      lastLogin: new Date().toLocaleString(),
    };

    localStorage.setItem("portsync_auth", "true");
    localStorage.setItem("portsync_employee", JSON.stringify(mockEmployee));
    
    setIsAuthenticated(true);
    setEmployee(mockEmployee);
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("portsync_auth");
    localStorage.removeItem("portsync_employee");
    setIsAuthenticated(false);
    setEmployee(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, employee, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
