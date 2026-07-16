'use client';

import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, AlertCircle } from 'lucide-react';
import { AdminLayout } from '@/components/admin/admin-layout';
import { AuthGuard } from '@/components/admin/auth-guard';
import { Button } from '@/components/ui/button';
import { useTrainings } from '@/hooks/use-trainings';
import { useAdminTrainings } from '@/hooks/use-admin-trainings';
import { CardSkeleton } from '@/components/ui/skeleton';

export default function AdminTrainingsPage() {
  const { data: trainings, isLoading, error } = useTrainings();
  const { deleteTraining, isDeleting } = useAdminTrainings();

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette formation ?')) {
      deleteTraining(id);
    }
  };

  return (
    <AuthGuard>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Formations</h1>
              <p className="mt-1 text-sm text-gray-600">Gérer les sessions de formation</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle formation
            </Button>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-4">
              {[...Array(5)].map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Impossible de charger les formations</p>
            </div>
          ) : (trainings && trainings.length > 0) ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lieu</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Places</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {trainings.map((training, index) => (
                    <motion.tr 
                      key={training.id} 
                      initial={{ opacity: 0, x: -20 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      transition={{ delay: index * 0.05 }} 
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{training.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {training.start_date ? new Date(training.start_date).toLocaleDateString('fr-FR') : '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{training.location || '-'}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{training.max_participants || '-'}</td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <button className="text-primary hover:text-primary/80 mr-3"><Edit className="h-4 w-4" /></button>
                        <button 
                          onClick={() => handleDelete(training.id)}
                          disabled={isDeleting}
                          className="text-red-600 hover:text-red-800 disabled:opacity-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune formation disponible</p>
            </div>
          )}
        </div>
      </AdminLayout>
    </AuthGuard>
  );
}