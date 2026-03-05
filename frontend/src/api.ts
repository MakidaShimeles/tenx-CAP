import axios from 'axios';

const API_BASE = 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export default api;

// ─── Calculator API ────────────────────────────────────────────
export const calculatorAPI = {
  debt: (data: { learners: number; avg_salary?: number; time_to_productivity_months?: number; turnover_rate?: number }) =>
    api.post('/calculator/debt', data),
  tcu: (data: { packet: string; is_reseller?: boolean; num_packets?: number }) =>
    api.post('/calculator/tcu', data),
  tcuPackets: () => api.get('/calculator/tcu/packets'),
  simulation: () => api.get('/calculator/simulation'),
};

// ─── Scenarios API ─────────────────────────────────────────────
export const scenariosAPI = {
  list: () => api.get('/scenarios/'),
  get: (id: string) => api.get(`/scenarios/${id}`),
  skillBridgeRoles: () => api.get('/scenarios/skill-bridge/roles'),
  skillBridgeRole: (id: string) => api.get(`/scenarios/skill-bridge/roles/${id}`),
};

// ─── Leads API ─────────────────────────────────────────────────
export const leadsAPI = {
  capture: (data: {
    name: string;
    email: string;
    organization: string;
    role: string;
    interest: string;
    pillar?: string;
    message?: string;
  }) => api.post('/leads/', data),
};
