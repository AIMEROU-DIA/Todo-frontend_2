import React, { useState, useEffect } from 'react';
import { Plus, LogOut, CheckSquare, Clock, AlertCircle, TrendingUp, Zap, Filter, Search } from 'lucide-react';
import { TaskDto } from '../types/api';
import { apiService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';

export function TaskDashboard() {
  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');
  const { logout, user } = useAuth(); // Récupération des données utilisateur

  // Fonction pour extraire les initiales
  const getInitials = (name: string) => {
    if (!name) return 'US'; // Utilisateur par défaut
    return name.split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const fetchedTasks = await apiService.getTasks();
      setTasks(fetchedTasks);
    } catch (err) {
      console.error('Fetch tasks error:', err);
      setError(err instanceof Error ? err.message : 'Échec du chargement des tâches');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData: Omit<TaskDto, 'id'>) => {
    try {
      setError('');
      const newTask = await apiService.createTask(taskData);
      setTasks([newTask, ...tasks]);
      setIsTaskFormOpen(false);
    } catch (err) {
      console.error('Create task error:', err);
      setError(err instanceof Error ? err.message : 'Échec de la création de la tâche');
    }
  };

  const handleUpdateTask = async (updatedTask: TaskDto) => {
    try {
      setError('');
      if (updatedTask.id) {
        const updated = await apiService.updateTask(updatedTask.id, updatedTask);
        setTasks(tasks.map(task => task.id === updated.id ? updated : task));
      }
    } catch (err) {
      console.error('Update task error:', err);
      setError(err instanceof Error ? err.message : 'Échec de la mise à jour de la tâche');
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      setError('');
      await apiService.deleteTask(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (err) {
      console.error('Delete task error:', err);
      setError(err instanceof Error ? err.message : 'Échec de la suppression de la tâche');
    }
  };

  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);
  const completionRate = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  // Filtrage des tâches
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         task.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'completed' && task.completed) ||
                         (filterStatus === 'pending' && !task.completed);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-violet-50 to-cyan-50 relative overflow-hidden">
      {/* Effets de fond animés */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-300 via-teal-300 to-cyan-300 rounded-full blur-3xl opacity-20 animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-amber-300 via-orange-300 to-rose-300 rounded-full blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
      </div>

      {/* En-tête avec couleurs naturelles */}
      <div className="relative overflow-hidden mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10"></div>
        <div className="relative max-w-8xl mx-auto px-5 py-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-4 border border-white/30 shadow-2xl">
              </div>
              <div>
                <h1 className="text-2xl font-black text-white mb-0 drop-shadow-lg">
                  Gestionnaire de Tâches
                </h1>
                <div className="bg-white/20 backdrop-blur-xl rounded-2xl w-16 h-16 flex items-center justify-center border border-white/30 shadow-xl hover:scale-110 transition-transform duration-300 cursor-pointer">
                  <span className="text-white font-black text-xl">
                    {getInitials(user?.name || user?.username || user?.email || 'Utilisateur')}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="bg-white/20 backdrop-blur-xl rounded-2xl px-6 py-3 border border-white/30 shadow-xl">
                <span className="text-white font-bold text-lg">
                  {completionRate}% Réussite
                </span>
              </div>
              <button
                onClick={logout}
                className="bg-white/25 backdrop-blur-xl hover:bg-white/35 border border-white/30 text-white px-6 py-3 rounded-2xl transition-all duration-300 flex items-center gap-3 hover:scale-110 shadow-xl hover:shadow-2xl group"
              >
                <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-semibold">Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-8 py-4 relative z-10">
        {/* Cartes statistiques avec néomorphisme */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-12">
          <div className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 hover:shadow-3xl hover:scale-110 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 p-4 rounded-2xl shadow-xl group-hover:scale-125 group-hover:rotate-6 transition-all duration-500">
                <CheckSquare className="w-8 h-8 text-white drop-shadow-sm" />
              </div>
              <div>
                <p className="text-4xl font-black text-gray-900 mb-2">{tasks.length}</p>
                <p className="text-gray-600 text-base font-semibold">Total des Tâches</p>
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 hover:shadow-3xl hover:scale-110 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 p-4 rounded-2xl shadow-xl group-hover:scale-125 group-hover:rotate-6 transition-all duration-500">
                <Clock className="w-8 h-8 text-white drop-shadow-sm" />
              </div>
              <div>
                <p className="text-4xl font-black text-gray-900 mb-2">{pendingTasks.length}</p>
                <p className="text-gray-600 text-base font-semibold">En Cours</p>
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 hover:shadow-3xl hover:scale-110 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 p-4 rounded-2xl shadow-xl group-hover:scale-125 group-hover:rotate-6 transition-all duration-500">
                <Zap className="w-8 h-8 text-white drop-shadow-sm" />
              </div>
              <div>
                <p className="text-4xl font-black text-gray-900 mb-2">{completedTasks.length}</p>
                <p className="text-gray-600 text-base font-semibold">Terminées</p>
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 hover:shadow-3xl hover:scale-110 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="bg-gradient-to-br from-purple-500 via-violet-500 to-fuchsia-500 p-4 rounded-2xl shadow-xl group-hover:scale-125 group-hover:rotate-6 transition-all duration-500">
                <TrendingUp className="w-8 h-8 text-white drop-shadow-sm" />
              </div>
              <div>
                <p className="text-4xl font-black text-gray-900 mb-2">{completionRate}%</p>
                <p className="text-gray-600 text-base font-semibold">Taux de Réussite</p>
              </div>
            </div>
          </div>
        </div>

        {/* Barre d'actions premium */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-8 mb-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-purple-500/5 to-fuchsia-500/5"></div>
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 relative z-10">
            <div className="flex items-center gap-6 flex-1">
              <div className="relative flex-1 max-w-lg">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-6 h-6" />
                <input
                  type="text"
                  placeholder="Rechercher des tâches..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-200 transition-all duration-300 text-lg font-medium bg-white/80 backdrop-blur-sm shadow-inner"
                />
              </div>
              
              <div className="flex items-center gap-4 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 border-2 border-gray-200 shadow-inner">
                <Filter className="w-6 h-6 text-violet-600" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="px-4 py-2 rounded-xl border-0 focus:ring-2 focus:ring-violet-300 transition-all duration-300 bg-transparent font-semibold text-gray-700 cursor-pointer"
                >
                  <option value="all">Toutes les Tâches</option>
                  <option value="pending">En Attente</option>
                  <option value="completed">Terminées</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setIsTaskFormOpen(true)}
              className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-4 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="bg-white/30 rounded-full p-2 group-hover:rotate-180 transition-transform duration-500 relative z-10">
                <Plus className="w-5 h-5" />
              </div>
              <span className="text-lg relative z-10">Créer une Tâche</span>
            </button>
          </div>
        </div>

        {/* Message d'erreur premium */}
        {error && (
          <div className="bg-red-50/95 backdrop-blur-xl border-2 border-red-200 rounded-3xl p-8 mb-10 flex items-center gap-6 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5"></div>
            <div className="bg-red-100 p-4 rounded-2xl shadow-lg relative z-10">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <div className="relative z-10">
              <h3 className="font-black text-red-900 mb-2 text-xl">Erreur</h3>
              <span className="text-red-700 text-lg font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* État de chargement premium */}
        {loading ? (
          <div className="text-center py-20">
            <div className="relative mx-auto w-24 h-24 mb-8">
              <div className="absolute inset-0 border-8 border-violet-200 rounded-full"></div>
              <div className="absolute inset-0 border-8 border-violet-600 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-2 border-4 border-purple-300 rounded-full animate-spin animation-reverse"></div>
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-3">Chargement de vos tâches</h3>
            <p className="text-gray-600 text-lg font-medium">Veuillez patienter pendant que nous récupérons vos données...</p>
          </div>
        ) : (
          /* Grille de tâches premium */
          <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-8">
            {filteredTasks.length === 0 ? (
              <div className="col-span-full">
                <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-16 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-gray-100/50"></div>
                  <div className="bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl relative z-10">
                    <CheckSquare className="w-14 h-14 text-white drop-shadow-lg" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-4 relative z-10">
                    {searchTerm || filterStatus !== 'all' ? 'Aucune tâche trouvée' : 'Prêt à être productif ?'}
                  </h3>
                  <p className="text-gray-600 mb-8 max-w-lg mx-auto text-lg font-medium relative z-10">
                    {searchTerm || filterStatus !== 'all' 
                      ? 'Essayez d\'ajuster vos critères de recherche ou de filtre' 
                      : 'Créez votre première tâche et commencez à organiser votre flux de travail'}
                  </p>
                  {!searchTerm && filterStatus === 'all' && (
                    <button
                      onClick={() => setIsTaskFormOpen(true)}
                      className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 text-white px-8 py-4 rounded-2xl font-bold inline-flex items-center gap-4 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 relative z-10"
                    >
                      <Plus className="w-6 h-6" />
                      Créez Votre Première Tâche
                    </button>
                  )}
                </div>
              </div>
            ) : (
              filteredTasks.map((task, index) => (
                <div
                  key={task.id}
                  className="transform transition-all duration-500 hover:scale-105 hover:z-10"
                  style={{
                    animationDelay: `${index * 0.15}s`,
                    animation: 'fadeInUp 0.8s ease-out forwards'
                  }}
                >
                  <TaskCard
                    task={task}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                  />
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={() => setIsTaskFormOpen(false)}
        onSubmit={handleCreateTask}
      />

      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(50px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          .animation-delay-1000 {
            animation-delay: 1s;
          }
          
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          
          .animation-reverse {
            animation-direction: reverse;
          }
        `}
      </style>
    </div>
  );
}