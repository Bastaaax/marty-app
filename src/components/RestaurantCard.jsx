import { Link } from 'react-router-dom';
import { Star, MapPin, Users, Heart } from 'lucide-react';
import { useState } from 'react';

export default function RestaurantCard({ restaurant }) {
  const [liked, setLiked] = useState(false);

  return (
    <Link to={`/restaurant/${restaurant.id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-100 mb-3">
        <img
          src={restaurant.coverImage}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2">
          {restaurant.tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                tag === 'Coup de cœur'
                  ? 'bg-orange-500 text-white'
                  : tag === 'Premium'
                  ? 'bg-gray-900 text-white'
                  : tag === 'Très demandé'
                  ? 'bg-rose-500 text-white'
                  : 'bg-white text-gray-800'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        {/* Favorite */}
        <button
          onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${liked ? 'fill-rose-500 text-rose-500' : 'text-gray-600'}`}
          />
        </button>
        {/* Owned badge */}
        {restaurant.isOwned && (
          <div className="absolute bottom-3 left-3 bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Votre restaurant
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm leading-tight">{restaurant.name}</h3>
            <p className="text-gray-500 text-sm flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5" />
              {restaurant.city}
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-3.5 h-3.5 fill-gray-900 text-gray-900" />
            <span className="text-sm font-medium text-gray-900">{restaurant.rating}</span>
          </div>
        </div>
        <p className="text-gray-500 text-sm line-clamp-2">{restaurant.shortDescription}</p>
        <p className="text-gray-900 text-sm">
          <span className="font-semibold">{restaurant.pricePerDay} €</span>
          <span className="text-gray-500"> / jour</span>
        </p>
      </div>
    </Link>
  );
}
