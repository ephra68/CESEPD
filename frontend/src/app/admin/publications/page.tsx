'use client';

import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Eye, AlertCircle } from 'lucide-react';
import { AdminLayout } from '@/components/admin/admin-layout';
import { AuthGuard } from '@/components/admin/auth-guard';
import { Button } from '@/components/ui/button';
import { usePublications } from '@/hooks/use-publications';
import { useAdminPublications } from '@/hooks/use-admin-publications';
import { CardSkeleton } from '@/components/ui/skeleton';

export default function AdminPublicationsPage() {
  const { data: publications, isLoading, error } = usePublications();
  const { deletePublication, isDeleting } = useAdminPublications();

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette publication ?')) {
      deletePublication(id);
    }
  };

  return (
    <AuthGuard>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Publications</h1>
              <p className="mt-1 text-sm text-gray-600">Gérer les publications et rapports</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle publication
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
              <p className="text-muted-foreground">Impossible de charger les publications</p>
            </div>
          ) : (publications && publications.length > 0) ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {publications.map((pub, index) => (
                    <motion.tr 
                      key={pub.id} 
                      initial={{ opacity: 0, x: -20 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      transition={{ delay: index * 0.05 }} 
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{pub.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{pub.publication_type}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {pub.publication_date ? new Date(pub.publication_date).toLocaleDateString('fr-FR') : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${pub.is_active ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                          {pub.is_active ? 'Publié' : 'Brouillon'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <button className="text-primary hover:text-primary/80 mr-3"><Edit className="h-4 w-4" /></button>
                        <button 
                          onClick={() => handleDelete(pub.id)}
                          disabled={isDeleting}
                          className="text-red-600 hover:text-red-800 mr-3 disabled:opacity-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-800"><Eye className="h-4 w-4" /></button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune publication disponible</p>
            </div>
          )}
        </div>
      </AdminLayout>
    </AuthGuard>
  );
}