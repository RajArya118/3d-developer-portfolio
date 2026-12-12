import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CustomCursor } from './components/common/CustomCursor';
import { Preloader } from './components/common/Preloader';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AmbientBackground3D } from './components/three/AmbientBackground3D';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const [loaded, setLoaded] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-cyber-grid relative min-h-screen bg-[#050507] text-slate-100">
        {!loaded && <Preloader onComplete={handlePreloaderComplete} />}
        <CustomCursor />
        <ScrollProgress />
        <AmbientBackground3D />

        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
