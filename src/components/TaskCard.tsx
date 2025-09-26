import  { useState } from 'react';
import { CheckCircle2, Circle, Edit3, Trash2, Save, X, Clock, Calendar } from 'lucide-react';
import { TaskDto } from '../types/api';

interface TaskCardProps {
  task: TaskDto;
  onUpdate: (task: TaskDto) => void;
  onDelete: (id: number) => void;
}

export function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: task.title,
    description: task.description,
  });

  const handleToggleComplete = () => {
    onUpdate({ ...task, completed: !task.completed });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    onUpdate({ ...task, ...editForm });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({ title: task.title, description: task.description });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (task.id && confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      onDelete(task.id);
    }
  };

  return (
    <div className={`
      group relative overflow-hidden transition-all duration-500 
      ${task.completed 
        ? 'bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 border-2 border-emerald-200/60' 
        : 'bg-gradient-to-br from-white via-slate-50 to-gray-50 border-2 border-gray-200/60 hover:border-emerald-300/60'
      }
      rounded-3xl shadow-lg hover:shadow-2xl backdrop-blur-sm
      transform hover:scale-[1.02] hover:-translate-y-1
    `}>
      {/* Effet de lumière subtil */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
      
      {/* Ligne décorative sur le côté */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${
        task.completed 
          ? 'bg-gradient-to-b from-emerald-500 to-green-500' 
          : 'bg-gradient-to-b from-gray-300 to-gray-400 group-hover:from-emerald-500 group-hover:to-teal-500'
      }`}></div>

      <div className="p-8 relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            {/* Bouton de statut stylisé */}
            <button
              onClick={handleToggleComplete}
              className={`
                mt-1 p-2 rounded-full transition-all duration-300 group/btn
                ${task.completed 
                  ? 'bg-emerald-100 hover:bg-emerald-200 shadow-lg shadow-emerald-200/50' 
                  : 'bg-gray-100 hover:bg-emerald-100 shadow-lg hover:shadow-emerald-200/50'
                }
              `}
            >
              {task.completed ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 group-hover/btn:scale-110 transition-transform duration-300" />
              ) : (
                <Circle className="w-6 h-6 text-gray-400 group-hover/btn:text-emerald-600 group-hover/btn:scale-110 transition-all duration-300" />
              )}
            </button>

            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg font-semibold"
                    placeholder="Titre de la tâche"
                  />
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 transition-all duration-300 bg-white/80 backdrop-blur-sm resize-none"
                    rows={3}
                    placeholder="Description de la tâche"
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl hover:from-emerald-700 hover:to-green-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      <Save className="w-4 h-4" />
                      Sauvegarder
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-600 to-slate-600 text-white rounded-xl hover:from-gray-700 hover:to-slate-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      <X className="w-4 h-4" />
                      Annuler
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className={`font-bold text-xl mb-3 transition-all duration-300 ${
                    task.completed 
                      ? 'text-emerald-800 line-through opacity-75' 
                      : 'text-gray-900 group-hover:text-emerald-800'
                  }`}>
                    {task.title}
                  </h3>
                  <p className={`text-lg leading-relaxed transition-all duration-300 ${
                    task.completed 
                      ? 'text-emerald-700 opacity-75' 
                      : 'text-gray-600 group-hover:text-gray-700'
                  }`}>
                    {task.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          {!isEditing && (
            <div className="flex items-center gap-2 ml-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <button
                onClick={handleEdit}
                className="p-3 text-gray-400 hover:text-emerald-600 bg-white/80 hover:bg-emerald-50 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm hover:scale-110"
                title="Modifier"
              >
                <Edit3 className="w-5 h-5" />
              </button>
              <button
                onClick={handleDelete}
                className="p-3 text-gray-400 hover:text-red-600 bg-white/80 hover:bg-red-50 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm hover:scale-110"
                title="Supprimer"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Section inférieure avec statut et métadonnées */}
        <div className="mt-6 flex items-center justify-between">
          <div className={`
            px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 shadow-md transition-all duration-300
            ${task.completed
              ? 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200'
              : 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 border border-amber-200'
            }
          `}>
            {task.completed ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Terminée
              </>
            ) : (
              <>
                <Clock className="w-4 h-4" />
                En Cours
              </>
            )}
          </div>

          {/* Info supplémentaire avec date de création */}
          <div className="flex items-center gap-2 text-gray-500 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300">
            <Calendar className="w-4 h-4" />
            <span>Créée récemment</span>
          </div>
        </div>

        {/* Effet de progression visuelle */}
        {task.completed && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 rounded-b-3xl"></div>
        )}
      </div>
    </div>
  );
}