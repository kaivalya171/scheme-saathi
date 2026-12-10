import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ScenarioProvider, useScenario } from './state/scenarioStore';
import { DemoDrawer } from './components/ui/DemoDrawer';
import { WebsiteApp } from './pages/WebsiteApp';
import { InteractiveDemo } from './pages/InteractiveDemo';
import { GalleryPage } from './pages/GalleryPage';
import { ShotRunnerPage } from './pages/ShotRunnerPage';

const AppRoutes: React.FC = () => {
  const { isShotMode } = useScenario();
  const location = useLocation();
  const showLegacyDrawer =
    location.pathname.startsWith('/demo-sandbox') ||
    location.pathname.startsWith('/gallery') ||
    location.pathname.startsWith('/shot');

  return (
    <MotionConfig reducedMotion={isShotMode ? 'always' : 'user'}>
      <Routes>
        <Route path="/" element={<WebsiteApp />} />
        <Route path="/demo" element={<WebsiteApp />} />
        <Route path="/demo-sandbox" element={<InteractiveDemo />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/shot/:id" element={<ShotRunnerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {showLegacyDrawer && <DemoDrawer />}
    </MotionConfig>
  );
};

export function App() {
  return (
    <ScenarioProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ScenarioProvider>
  );
}

export default App;
