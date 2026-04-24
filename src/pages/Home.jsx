import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, MapPin, Calendar, ChevronDown, X } from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants } from '../data/restaurants';

const cities = ['Toutes les villes', 'Paris', 'Lyon', 'Marseille', 'Bordeaux'];
const cuisines = ['Tous les types', 'Française', 'Gastronomique', 'Méditerranéenne', 'Italienne', 'Contemporaine'];

export default function Home() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('Toutes les villes');
  const [cuisine, setCuisine] = useState('Tous les types');
  const [maxPrice, setMaxPrice] = useState(500);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return restaurants.filter((r) => {
      const matchSearch =
        !search ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.city.toLowerCase().includes(search.toLowerCase()) ||
        r.type.toLowerCase().includes(search.toLowerCase());
      const matchCity = city === 'Toutes les villes' || r.city.toLowerCase().includes(city.toLowerCase());
      const matchCuisine = cuisine === 'Tous les types' || r.cuisine === cuisine;
      const matchPrice = r.pricePerDay <= maxPrice;
      return matchSearch && matchCity && matchCuisine && matchPrice;
    });
  }, [search, city, cuisine, maxPrice]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div
        className="relative bg-gray-900 text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=600&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-gray-900/50 to-gray-900/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Testez votre concept.<br />
            <span className="text-orange-400">Sans risque.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Louez un restaurant professionnel à la journée ou à la semaine pour expérimenter, innover et valider votre idée.
          </p>

          {/* Search bar */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <Search className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Nom, ville, type de cuisine..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full text-gray-900 placeholder-gray-400 bg-transparent outline-none text-sm"
                />
              </div>
              <div className="hidden sm:block w-px bg-gray-200 my-2" />
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="text-gray-700 bg-transparent outline-none text-sm cursor-pointer"
                >
                  {cities.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
                Rechercher
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {cuisines.map((c) => (
              <button
                key={c}
                onClick={() => setCuisine(c)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                  cuisine === c
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:shadow-md transition-shadow ml-3"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtres
          </button>
        </div>

        {/* Extended filters */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Budget max par jour : <span className="text-orange-500">{maxPrice} €</span>
                </label>
                <input
                  type="range"
                  min={100}
                  max={600}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>100 €</span>
                  <span>600 €</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Ville</label>
                <div className="flex flex-wrap gap-2">
                  {cities.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCity(c)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        city === c
                          ? 'bg-gray-900 text-white border-gray-900'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results count */}
        <p className="text-gray-500 text-sm mb-6">
          <span className="font-semibold text-gray-900">{filtered.length} restaurant{filtered.length > 1 ? 's' : ''}</span> disponible{filtered.length > 1 ? 's' : ''}
          {city !== 'Toutes les villes' && ` à ${city}`}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {filtered.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-3xl mb-3">🍽️</p>
            <p className="text-lg font-semibold text-gray-700">Aucun restaurant trouvé</p>
            <p className="text-gray-500 text-sm mt-1">Essayez d'ajuster vos filtres</p>
            <button
              onClick={() => { setSearch(''); setCity('Toutes les villes'); setCuisine('Tous les types'); setMaxPrice(500); }}
              className="mt-4 text-orange-500 font-medium text-sm hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="bg-orange-50 border-t border-orange-100 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Vous avez un restaurant qui dort ?
          </h2>
          <p className="text-gray-600 mb-6 text-lg">
            Rentabilisez vos fermetures hebdomadaires ou saisonnières en quelques clics.
          </p>
          <a
            href="/mon-espace"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm"
          >
            Proposer mon restaurant
          </a>
        </div>
      </div>
    </div>
  );
}
