import { createContext, useContext, useState, ReactNode } from 'react';

export type RoleId = 'cdo' | 'ngo' | 'minister' | 'training_manager' | 'consultant' | '';

export interface RoleProfile {
  id: RoleId;
  label: string;
  title: string;
  orgType: string;
  icon: string;
}

export const ROLES: RoleProfile[] = [
  { id: 'cdo',              label: 'CDO',              title: 'Chief Digital Officer',     orgType: 'Enterprise',          icon: '🏢' },
  { id: 'ngo',              label: 'NGO Director',     title: 'NGO / Development Director', orgType: 'Social Impact',       icon: '🌍' },
  { id: 'minister',         label: 'Government',       title: 'Minister / MDA',             orgType: 'Public Sector',       icon: '🏛️' },
  { id: 'training_manager', label: 'L&D Manager',      title: 'Training & L&D Manager',     orgType: 'Corporate',           icon: '📚' },
  { id: 'consultant',       label: 'Reseller',         title: 'Consultant / Agency',        orgType: 'Partner / Reseller',  icon: '🤝' },
];

interface RoleContextType {
  role: RoleProfile | null;
  setRoleById: (id: RoleId) => void;
  clearRole: () => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<RoleProfile | null>(() => {
    const saved = localStorage.getItem('tenx_role');
    return ROLES.find(r => r.id === saved) ?? null;
  });

  const setRoleById = (id: RoleId) => {
    const found = ROLES.find(r => r.id === id) ?? null;
    setRole(found);
    if (found) localStorage.setItem('tenx_role', found.id);
  };

  const clearRole = () => {
    setRole(null);
    localStorage.removeItem('tenx_role');
  };

  return (
    <RoleContext.Provider value={{ role, setRoleById, clearRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within RoleProvider');
  return ctx;
}
