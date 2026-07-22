import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LangProvider } from './context/LangContext';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Blobs from './components/Blobs';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WorksPage from './pages/WorksPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LangProvider>
          <div className="relative min-h-screen overflow-x-hidden">
            <ScrollToTop />
            <LoadingScreen />
            <CustomCursor />
            <ScrollProgress />
            <Blobs />
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/works" element={<WorksPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </LangProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
