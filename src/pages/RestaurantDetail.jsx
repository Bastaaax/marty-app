import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star, MapPin, Users, Maximize2, ChevronLeft, ChevronRight,
  Heart, Share2, CheckCircle2, Calendar, Shield, Award, X
} from 'lucide-react';
import { restaurants, reviews } from '../data/restaurants';

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i <= rating ? 'fill-gray-900 text-gray-900' : 'fill-gray-200 text-gray-200'}`}
        />
      ))}
    </div>
  );
}

function DatePicker({ restaurant }) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [booked, setBooked] = useState(false);

  const days = startDate && endDate
    ? Math.max(1, Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)))
    : 0;
  const total = days * restaurant.pricePerDay;
  const serviceFee = Math.round(total * 0.12);

  return (
    <div className="border border-gray-200 rounded-2xl p-6 shadow-lg sticky top-24">
      <div className="flex items-baseline justify-between mb-5">
        <div>
          <span className="text-2xl font-bold text-gray-900">{restaurant.pricePerDay} €</span>
          <span className="text-gray-500 text-sm"> / jour</span>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-gray-900 text-gray-900" />
          <span className="font-semibold text-sm">{restaurant.rating}</span>
          <span className="text-gray-400 text-sm">({restaurant.reviewCount})</span>
        </div>
      </div>

      {booked ? (
        <div className="text-center py-6">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <p className="font-semibold text-gray-900 mb-1">Demande envoyée !</p>
          <p className="text-sm text-gray-500 mb-4">
            {restaurant.owner.name} vous répondra sous {restaurant.owner.responseTime}.
          </p>
          <button
            onClick={() => { setBooked(false); setStartDate(''); setEndDate(''); }}
            className="text-sm text-orange-500 hover:underline"
          >
            Nouvelle réservation
          </button>
        </div>
      ) : (
        <>
          <div className="border border-gray-200 rounded-xl overflow-hidden mb-4">
            <div className="grid grid-cols-2 divide-x divide-gray-200">
              <div className="p-3">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">Arrivée</label>
                <input
                  type="date"
                  value={startDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full text-sm text-gray-900 outline-none bg-transparent"
                />
              </div>
              <div className="p-3">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">Départ</label>
                <input
                  type="date"
                  value={endDate}
                  min={startDate || new Date().toISOString().split('T')[0]}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full text-sm text-gray-900 outline-none bg-transparent"
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => startDate && endDate && setBooked(true)}
            className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-colors ${
              startDate && endDate
                ? 'bg-orange-500 hover:bg-orange-600 text-white'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {startDate && endDate ? 'Réserver' : 'Choisissez vos dates'}
          </button>

          {days > 0 && (
            <div className="mt-4 space-y-2 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{restaurant.pricePerDay} € × {days} jour{days > 1 ? 's' : ''}</span>
                <span>{total} €</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Frais de service Marty</span>
                <span>{serviceFee} €</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-gray-900 pt-2 border-t border-gray-100">
                <span>Total</span>
                <span>{total + serviceFee} €</span>
              </div>
            </div>
          )}

          <p className="text-center text-xs text-gray-400 mt-3">
            Minimum {restaurant.availability.minDays} jour{restaurant.availability.minDays > 1 ? 's' : ''}
          </p>
        </>
      )}

      {/* Trust signals */}
      <div className="mt-5 pt-5 border-t border-gray-100 space-y-3">
        <div className="flex items-center gap-2.5 text-sm text-gray-600">
          <Shield className="w-4 h-4 text-orange-500 shrink-0" />
          <span>Paiement sécurisé · Annulation flexible</span>
        </div>
        <div className="flex items-center gap-2.5 text-sm text-gray-600">
          <Award className="w-4 h-4 text-orange-500 shrink-0" />
          <span>Propriétaire vérifié par Marty</span>
        </div>
      </div>
    </div>
  );
}

export default function RestaurantDetail() {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === id);
  const restaurantReviews = reviews[id] || [];
  const [activePhoto, setActivePhoto] = useState(0);
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🍽️</p>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Restaurant introuvable</h2>
          <Link to="/" className="text-orange-500 hover:underline">← Retour à l'accueil</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Photo gallery modal */}
      {showAllPhotos && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={() => setShowAllPhotos(false)}
            className="absolute top-5 right-5 text-white hover:text-gray-300 transition-colors"
          >
            <X className="w-7 h-7" />
          </button>
          <button
            onClick={() => setActivePhoto((p) => (p - 1 + restaurant.images.length) % restaurant.images.length)}
            className="absolute left-5 text-white hover:text-gray-300"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <img
            src={restaurant.images[activePhoto]}
            alt=""
            className="max-h-[85vh] max-w-[85vw] object-contain rounded-lg"
          />
          <button
            onClick={() => setActivePhoto((p) => (p + 1) % restaurant.images.length)}
            className="absolute right-5 text-white hover:text-gray-300"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          <div className="absolute bottom-5 flex gap-2">
            {restaurant.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActivePhoto(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === activePhoto ? 'bg-white' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
          <Link to="/" className="hover:underline hover:text-gray-700">Explorer</Link>
          <span>›</span>
          <span className="text-gray-700">{restaurant.city}</span>
          <span>›</span>
          <span className="text-gray-900 font-medium">{restaurant.name}</span>
        </div>

        {/* Title */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{restaurant.name}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-gray-900 text-gray-900" />
                <strong className="text-gray-900">{restaurant.rating}</strong>
                <span>({restaurant.reviewCount} avis)</span>
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {restaurant.address}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-gray-100 text-sm text-gray-600 transition-colors">
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Partager</span>
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-gray-100 text-sm text-gray-600 transition-colors">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Enregistrer</span>
            </button>
          </div>
        </div>

        {/* Photo grid */}
        <div className="relative grid grid-cols-4 grid-rows-2 gap-2 rounded-2xl overflow-hidden h-72 sm:h-96 mb-10">
          {restaurant.images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden bg-gray-100 cursor-pointer group ${
                i === 0 ? 'col-span-2 row-span-2' : ''
              }`}
              onClick={() => { setActivePhoto(i); setShowAllPhotos(true); }}
            >
              <img
                src={img}
                alt={`${restaurant.name} ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
          <button
            onClick={() => setShowAllPhotos(true)}
            className="absolute bottom-4 right-4 bg-white border border-gray-200 text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm hover:shadow-md transition-shadow flex items-center gap-1.5"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Voir toutes les photos
          </button>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left — Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Summary */}
            <div className="pb-8 border-b border-gray-200">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{restaurant.type}</h2>
                  <div className="flex items-center gap-4 text-gray-500 text-sm mt-1">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {restaurant.capacity} couverts
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="w-4 h-4" />
                      {restaurant.surface} m²
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Min. {restaurant.availability.minDays} jours
                    </span>
                  </div>
                </div>
                <img
                  src={restaurant.owner.avatar}
                  alt={restaurant.owner.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow"
                />
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-8 border-b border-gray-200">
              {[
                { icon: Shield, title: 'Propriétaire vérifié', desc: 'Identité et établissement contrôlés' },
                { icon: Award, title: 'Équipements certifiés', desc: 'Conforme aux normes professionnelles' },
                { icon: CheckCircle2, title: 'Annulation flexible', desc: 'Remboursement jusqu\'à 48h avant' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <Icon className="w-6 h-6 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="pb-8 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">À propos de ce restaurant</h2>
              <p className="text-gray-600 leading-relaxed">{restaurant.description}</p>
            </div>

            {/* Amenities */}
            <div className="pb-8 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Équipements inclus</h2>
              <div className="grid grid-cols-2 gap-3">
                {restaurant.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    {amenity}
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Star className="w-5 h-5 fill-gray-900 text-gray-900" />
                <h2 className="text-lg font-semibold text-gray-900">
                  {restaurant.rating} · {restaurant.reviewCount} avis
                </h2>
              </div>

              {restaurantReviews.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {restaurantReviews.map((review) => (
                    <div key={review.id}>
                      <div className="flex items-center gap-3 mb-2">
                        <img
                          src={review.avatar}
                          alt={review.author}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold text-sm text-gray-900">{review.author}</p>
                          <p className="text-xs text-gray-400">{review.date}</p>
                        </div>
                      </div>
                      <StarRating rating={review.rating} />
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{review.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm italic">Aucun avis pour le moment.</p>
              )}
            </div>

            {/* Owner */}
            <div className="pt-8 border-t border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Votre hôte</h2>
              <div className="flex items-start gap-4">
                <img
                  src={restaurant.owner.avatar}
                  alt={restaurant.owner.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-900">{restaurant.owner.name}</p>
                    <CheckCircle2 className="w-4 h-4 text-orange-500" />
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                    <span>Taux de réponse : <strong className="text-gray-700">{restaurant.owner.responseRate}%</strong></span>
                    <span>Délai : <strong className="text-gray-700">{restaurant.owner.responseTime}</strong></span>
                  </div>
                  <button className="border border-gray-900 text-gray-900 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                    Contacter l'hôte
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Booking */}
          <div className="lg:col-span-1">
            <DatePicker restaurant={restaurant} />
          </div>
        </div>
      </div>
    </div>
  );
}
