import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RestaurantDetail from './pages/RestaurantDetail';
import MonEspace from './pages/MonEspace';
import APropos from './pages/APropos';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />
            <Route path="/mon-espace" element={<MonEspace />} />
            <Route path="/a-propos" element={<APropos />} />
          </Routes>
        </main>
        <footer className="bg-gray-900 text-gray-400 text-sm py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-white font-bold">marty</span>
                <span>· La marketplace des restaurateurs</span>
              </div>
              <div className="flex items-center gap-6">
                <a href="/a-propos" className="hover:text-white transition-colors">À propos</a>
                <a href="#" className="hover:text-white transition-colors">Aide</a>
                <a href="#" className="hover:text-white transition-colors">CGU</a>
                <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
              </div>
              <p>© 2026 Marty SAS</p>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
