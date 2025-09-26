import React, { useState } from 'react';
import { UserPlus, User, Mail, Lock, AlertCircle, CheckCircle, Eye, EyeOff, Sparkles } from 'lucide-react';
import { RegisterDto } from '../types/api';
import { apiService } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface RegisterFormProps {
  onToggleMode: () => void;
}

export function RegisterForm({ onToggleMode }: RegisterFormProps) {
  const [formData, setFormData] = useState<RegisterDto>({
    username: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = await apiService.register(formData);
      setSuccess(true);
      setTimeout(() => {
        login(token);
      }, 1500);
    } catch (err) {
      setError('Échec de l\'inscription. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-violet-50 to-cyan-50 relative overflow-hidden p-4">
        {/* Effets de fond animés */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-300 via-teal-300 to-cyan-300 rounded-full blur-3xl opacity-20 animate-pulse animation-delay-1000"></div>
        </div>

        <div className="w-full max-w-lg mx-auto relative z-10">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden animate-fadeInUp">
            {/* En-tête de succès */}
            <div className="relative bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 px-8 py-16 text-center">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10"></div>
              <div className="relative z-10">
                <div className="bg-white/25 backdrop-blur-xl w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl border border-white/30 animate-bounce">
                  <CheckCircle className="w-12 h-12 text-white drop-shadow-lg" />
                </div>
                <h1 className="text-3xl font-black text-white mb-3 drop-shadow-lg">
                  Compte Créé avec Succès !
                </h1>
                <p className="text-green-100 text-lg font-medium mb-4">
                  Bienvenue dans votre nouvel espace de travail
                </p>
                <div className="flex items-center justify-center gap-2 text-green-100">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                  <span className="text-base font-medium">Connexion automatique en cours...</span>
                  <Sparkles className="w-5 h-5 animate-pulse animation-delay-500" />
                </div>
              </div>
            </div>

            {/* Barre de progression */}
            <div className="h-2 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 animate-pulse"></div>
          </div>
        </div>

        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          .animate-fadeInUp {
            animation: fadeInUp 0.8s ease-out forwards;
          }
          
          .animation-delay-500 {
            animation-delay: 0.5s;
          }
          
          .animation-delay-1000 {
            animation-delay: 1s;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-violet-50 to-cyan-50 relative overflow-hidden p-4">
      {/* Effets de fond animés */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-300 via-teal-300 to-cyan-300 rounded-full blur-3xl opacity-20 animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-amber-300 via-orange-300 to-rose-300 rounded-full blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="w-full max-w-lg mx-auto relative z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
          {/* En-tête avec dégradé */}
          <div className="relative bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-8 py-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10"></div>
            <div className="relative z-10">
              <div className="bg-white/25 backdrop-blur-xl w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl border border-white/30">
                <UserPlus className="w-10 h-10 text-white drop-shadow-lg" />
              </div>
              <h1 className="text-3xl font-black text-white mb-2 drop-shadow-lg">
                Créer un Compte
              </h1>
              <p className="text-violet-100 text-lg font-medium">
                Rejoignez-nous dès aujourd'hui
              </p>
            </div>
          </div>

          <div className="p-8">
            {error && (
              <div className="bg-red-50/90 backdrop-blur-sm border-2 border-red-200 rounded-2xl p-4 mb-6 flex items-center gap-3 shadow-lg">
                <div className="bg-red-100 p-2 rounded-full">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <span className="text-red-700 font-medium">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Champ nom d'utilisateur */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 ml-1">
                  Nom d'utilisateur
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                    <User className="w-5 h-5 text-gray-400 group-focus-within:text-violet-600 transition-colors duration-300" />
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-violet-200 focus:border-violet-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg font-medium placeholder-gray-400 hover:border-violet-300"
                    placeholder="Choisissez un nom d'utilisateur"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/5 to-purple-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Champ email */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 ml-1">
                  Adresse email
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                    <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-violet-600 transition-colors duration-300" />
                  </div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-violet-200 focus:border-violet-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg font-medium placeholder-gray-400 hover:border-violet-300"
                    placeholder="Entrez votre adresse email"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/5 to-purple-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Champ mot de passe */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 ml-1">
                  Mot de passe
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                    <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-violet-600 transition-colors duration-300" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-12 pr-16 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-violet-200 focus:border-violet-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg font-medium placeholder-gray-400 hover:border-violet-300"
                    placeholder="Créez un mot de passe sécurisé"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-1 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                    )}
                  </button>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/5 to-purple-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              {/* Bouton d'inscription */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 disabled:from-gray-400 disabled:via-gray-400 disabled:to-gray-400 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl disabled:cursor-not-allowed transition-all duration-500 transform hover:scale-[1.02] disabled:hover:scale-100 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex items-center justify-center gap-3">
                  {loading ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Création du compte...
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-6 h-6" />
                      Créer mon compte
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Lien de connexion */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 text-lg">
                Déjà un compte ?{' '}
                <button
                  onClick={onToggleMode}
                  className="text-violet-600 hover:text-violet-700 font-bold transition-colors duration-300 hover:underline decoration-2 underline-offset-2"
                >
                  Se connecter
                </button>
              </p>
            </div>

            {/* Ligne décorative */}
            <div className="mt-8 flex items-center">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
              <div className="px-4 text-gray-400 text-sm font-medium">
                Rejoignez des milliers d'utilisateurs
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Effet de lumière en bas */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-3/4 h-6 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent blur-xl"></div>
      </div>

      <style>{`
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}