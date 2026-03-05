import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RoleProvider } from './context/RoleContext';
import Layout from './components/Layout';
import About from './pages/About';
import RolePage from './pages/RolePage';
import ContactPage from './pages/ContactPage';
import KnowledgeDebt from './pages/KnowledgeDebt';
import SpeedSimulator from './pages/SpeedSimulator';
import TCUBuilder from './pages/TCUBuilder';
import SkillBridge from './pages/SkillBridge';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <RoleProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<About />} />
            <Route path="role/:roleId" element={<RolePage />} />
            <Route path="contact"   element={<ContactPage />} />
            <Route path="debt"      element={<KnowledgeDebt />} />
            <Route path="simulator" element={<SpeedSimulator />} />
            <Route path="tcu"       element={<TCUBuilder />} />
            <Route path="bridge"    element={<SkillBridge />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </RoleProvider>
    </BrowserRouter>
  );
}
