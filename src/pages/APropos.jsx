import { Link } from 'react-router-dom';
import { ChefHat, Target, Shield, TrendingUp, Users, ArrowRight, Quote } from 'lucide-react';

const team = [
  {
    name: 'Adrien Beaumont',
    role: 'Co-fondateur & CEO',
    bio: 'Ex-chef étoilé, 15 ans en restauration. A perdu des dizaines de milliers d\'euros à tester des concepts sans filet.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face',
  },
  {
    name: 'Laura Chen',
    role: 'Co-fondatrice & CPO',
    bio: 'Ancienne responsable produit chez Deliveroo. Passionnée par l\'expérience utilisateur dans la foodtech.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face',
  },
  {
    name: 'Julien Marchand',
    role: 'CTO',
    bio: 'Ingénieur logiciel avec 10 ans d\'expérience dans les marketplaces. A construit les infrastructures d\'Alan et Qonto.',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=face',
  },
];

const values = [
  {
    icon: Target,
    title: 'Tester sans risquer',
    desc: 'Nous croyons que l\'innovation culinaire ne devrait pas reposer sur un investissement à 6 chiffres. Louer un restaurant, c\'est valider une idée au prix d\'une semaine de fonctionnement.',
  },
  {
    icon: Shield,
    title: 'Confiance & sécurité',
    desc: 'Chaque propriétaire est vérifié. Chaque locataire est assuré. Les paiements sont sécurisés et les annulations flexibles. Nous prenons en charge toute la couche de confiance.',
  },
  {
    icon: Users,
    title: 'Une communauté de pairs',
    desc: 'Marty n\'est pas un simple outil. C\'est une communauté de restaurateurs qui s\'entraident, partagent leurs espaces et font avancer la restauration française.',
  },
  {
    icon: TrendingUp,
    title: 'Rentabiliser l\'inoccupé',
    desc: 'Un restaurant fermé coûte. Avec Marty, vos fermetures hebdomadaires ou saisonnières deviennent une source de revenus complémentaires sans effort.',
  },
];

const stats = [
  { value: '320+', label: 'Restaurants partenaires' },
  { value: '1 200+', label: 'Restaurateurs actifs' },
  { value: '4,8 / 5', label: 'Note moyenne' },
  { value: '12', label: 'Villes couvertes' },
];

export default function APropos() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <ChefHat className="w-4 h-4" />
            La restauration mérite mieux
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-6">
            Marty, le marché des<br />
            <span className="text-orange-400">espaces restaurant</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Nous connectons les restaurateurs qui ont un espace dormant à ceux qui veulent tester une idée, un menu, un concept — sans prendre de risque financier démesuré.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-orange-500 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl sm:text-4xl font-bold">{value}</p>
                <p className="text-orange-100 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">
              Né d'une frustration.
              <br />
              <span className="text-orange-500">Construit pour vous.</span>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Adrien Beaumont, chef pendant 15 ans, a dépensé 180 000 € pour ouvrir un deuxième restaurant à Lyon. Six mois plus tard, le concept ne fonctionnait pas. Il a dû fermer.
              </p>
              <p>
                "Si j'avais pu louer un restaurant existant pendant deux semaines pour tester, j'aurais su. Et j'aurais économisé 170 000 €."
              </p>
              <p>
                C'est cette douleur — partagée par des milliers de restaurateurs — qui a donné naissance à <strong className="text-gray-900">Marty</strong>. Une plateforme simple, professionnelle, pensée par et pour des restaurateurs.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1581349485608-9469926a8e5e?w=700&h=500&fit=crop"
              alt="Restaurant professionnel"
              className="rounded-2xl shadow-xl w-full object-cover"
            />
            <div className="absolute -bottom-5 -left-5 bg-white border border-gray-100 rounded-2xl shadow-lg p-4 flex items-start gap-3">
              <Quote className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">180 000 €</p>
                <p className="text-xs text-gray-500">économisés en moyenne<br />par nos utilisateurs</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">Nos convictions</h2>
          <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
            Marty est construit sur quatre principes qui guident chaque décision produit.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-orange-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">L'équipe</h2>
        <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
          Des anciens de la restauration, de la tech et du monde des startups — unis par la même conviction.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map(({ name, role, bio, avatar }) => (
            <div key={name} className="text-center">
              <img
                src={avatar}
                alt={name}
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-orange-50"
              />
              <h3 className="font-semibold text-gray-900">{name}</h3>
              <p className="text-orange-500 text-sm font-medium mb-3">{role}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à tester votre prochain concept ?
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Rejoignez 1 200 restaurateurs qui font confiance à Marty pour innover sans risquer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
            >
              Explorer les restaurants
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/mon-espace"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
            >
              Proposer mon restaurant
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
