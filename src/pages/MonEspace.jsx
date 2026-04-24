import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User, Star, MapPin, CheckCircle2, Plus, Edit3, Eye,
  ChefHat, TrendingUp, Calendar, Euro, Upload, X
} from 'lucide-react';
import { currentUser, restaurants } from '../data/restaurants';

const ownedRestaurants = restaurants.filter((r) => r.isOwned);
const bookings = [
  {
    id: 'b1',
    restaurant: 'Le Comptoir du Marais',
    dates: '12 – 18 mai 2026',
    status: 'confirmed',
    amount: 2240,
  },
  {
    id: 'b2',
    restaurant: "L'Atelier de Lyon",
    dates: '2 – 8 juin 2026',
    status: 'pending',
    amount: 3465,
  },
];

const statusLabel = {
  confirmed: { label: 'Confirmée', color: 'bg-green-100 text-green-700' },
  pending: { label: 'En attente', color: 'bg-orange-100 text-orange-700' },
  cancelled: { label: 'Annulée', color: 'bg-gray-100 text-gray-500' },
};

export default function MonEspace() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({
    name: '', type: '', city: '', address: '', pricePerDay: '', capacity: '', surface: '', description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Tableau de bord' },
    { id: 'reservations', label: 'Mes réservations' },
    { id: 'mes-restaurants', label: 'Mes restaurants' },
    { id: 'profil', label: 'Mon profil' },
  ];

  function handleFormChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setShowAddForm(false);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5 py-6">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-full object-cover border-4 border-orange-100"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">{currentUser.name}</h1>
                {currentUser.verified && (
                  <CheckCircle2 className="w-5 h-5 text-orange-500" />
                )}
              </div>
              <p className="text-gray-500 text-sm">{currentUser.location} · Membre depuis {currentUser.memberSince}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Réservations actives', value: '2', icon: Calendar, color: 'text-orange-500' },
                { label: 'Restaurants listés', value: '1', icon: ChefHat, color: 'text-blue-500' },
                { label: 'Revenus ce mois', value: '0 €', icon: Euro, color: 'text-green-500' },
                { label: 'Note moyenne', value: '4.7', icon: Star, color: 'text-yellow-500' },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="bg-white rounded-2xl border border-gray-200 p-5">
                  <Icon className={`w-6 h-6 ${color} mb-3`} />
                  <p className="text-2xl font-bold text-gray-900">{value}</p>
                  <p className="text-xs text-gray-500 mt-1">{label}</p>
                </div>
              ))}
            </div>

            {/* Profile card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Mon profil restaurateur</h2>
                <button
                  onClick={() => setActiveTab('profil')}
                  className="text-sm text-orange-500 hover:underline"
                >
                  Modifier
                </button>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{currentUser.bio}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-orange-50 text-orange-700 px-3 py-1.5 rounded-full">
                  <ChefHat className="w-3.5 h-3.5" />
                  Restaurateur
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Profil vérifié
                </span>
              </div>
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => { setActiveTab('mes-restaurants'); setShowAddForm(true); }}
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-2xl p-6 text-left transition-colors group"
              >
                <Plus className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-semibold text-lg">Ajouter un restaurant</p>
                <p className="text-orange-100 text-sm mt-1">Commencez à louer votre espace</p>
              </button>
              <button
                onClick={() => setActiveTab('reservations')}
                className="bg-white border border-gray-200 hover:shadow-md text-gray-900 rounded-2xl p-6 text-left transition-all"
              >
                <Calendar className="w-8 h-8 mb-3 text-orange-500" />
                <p className="font-semibold text-lg">Mes réservations</p>
                <p className="text-gray-500 text-sm mt-1">2 réservations en cours</p>
              </button>
            </div>
          </div>
        )}

        {/* Réservations */}
        {activeTab === 'reservations' && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Mes réservations</h2>
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-2xl border border-gray-200 p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-gray-900">{booking.restaurant}</p>
                  <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {booking.dates}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-semibold text-gray-900">{booking.amount.toLocaleString('fr-FR')} €</p>
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusLabel[booking.status].color}`}>
                    {statusLabel[booking.status].label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mes restaurants */}
        {activeTab === 'mes-restaurants' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Mes restaurants</h2>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition-colors"
              >
                <Plus className="w-4 h-4" />
                Ajouter
              </button>
            </div>

            {submitted && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <p className="text-green-700 text-sm font-medium">
                  Votre restaurant a été soumis pour vérification. Nous vous contacterons sous 48h.
                </p>
              </div>
            )}

            {ownedRestaurants.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col sm:flex-row">
                <img
                  src={r.coverImage}
                  alt={r.name}
                  className="w-full sm:w-48 h-40 sm:h-auto object-cover"
                />
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{r.name}</h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {r.address}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 fill-gray-900 text-gray-900" />
                        <span className="font-semibold">{r.rating}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mt-2 line-clamp-2">{r.shortDescription}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <p className="text-gray-900 font-semibold text-sm">
                      {r.pricePerDay} € <span className="text-gray-400 font-normal">/ jour</span>
                    </p>
                    <div className="flex gap-2">
                      <Link
                        to={`/restaurant/${r.id}`}
                        className="flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-400 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Voir
                      </Link>
                      <button className="flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-400 transition-colors">
                        <Edit3 className="w-3.5 h-3.5" />
                        Modifier
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Add form modal */}
            {showAddForm && (
              <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Ajouter mon restaurant</h2>
                    <button onClick={() => setShowAddForm(false)}>
                      <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                    </button>
                  </div>
                  <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    {[
                      { name: 'name', label: 'Nom du restaurant', placeholder: 'Ex : La Table de Pierre', required: true },
                      { name: 'type', label: 'Type d\'établissement', placeholder: 'Ex : Bistrot, Brasserie, Gastronomique...', required: true },
                      { name: 'city', label: 'Ville', placeholder: 'Paris', required: true },
                      { name: 'address', label: 'Adresse complète', placeholder: '12 rue de la Paix, Paris 75002', required: true },
                    ].map(({ name, label, placeholder, required }) => (
                      <div key={name}>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
                        <input
                          type="text"
                          name={name}
                          value={form[name]}
                          onChange={handleFormChange}
                          placeholder={placeholder}
                          required={required}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                        />
                      </div>
                    ))}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Prix / jour (€)</label>
                        <input
                          type="number"
                          name="pricePerDay"
                          value={form.pricePerDay}
                          onChange={handleFormChange}
                          placeholder="300"
                          required
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Couverts</label>
                        <input
                          type="number"
                          name="capacity"
                          value={form.capacity}
                          onChange={handleFormChange}
                          placeholder="40"
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleFormChange}
                        placeholder="Décrivez votre restaurant, ses équipements, son ambiance..."
                        rows={4}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all resize-none"
                      />
                    </div>
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-orange-300 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-600">Ajouter des photos</p>
                      <p className="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 10 Mo</p>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition-colors"
                    >
                      Soumettre pour vérification
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Profil */}
        {activeTab === 'profil' && (
          <div className="max-w-xl space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Mon profil</h2>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <button className="text-sm text-orange-500 font-medium hover:underline">
                  Changer la photo
                </button>
              </div>

              {[
                { label: 'Prénom et nom', value: currentUser.name, type: 'text' },
                { label: 'Email', value: 'c.martinella@trattoria.fr', type: 'email' },
                { label: 'Téléphone', value: '+33 6 12 34 56 78', type: 'tel' },
                { label: 'Ville', value: currentUser.location, type: 'text' },
              ].map(({ label, value, type }) => (
                <div key={label}>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    {label}
                  </label>
                  <input
                    type={type}
                    defaultValue={value}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Rôle
                </label>
                <div className="flex gap-3">
                  {['restaurateur', 'loueur', 'les deux'].map((role) => (
                    <label key={role} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="role"
                        defaultChecked={role === 'restaurateur'}
                        className="accent-orange-500"
                      />
                      <span className="text-sm text-gray-700 capitalize">{role}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Bio
                </label>
                <textarea
                  defaultValue={currentUser.bio}
                  rows={4}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all resize-none"
                />
              </div>

              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition-colors">
                Enregistrer les modifications
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
