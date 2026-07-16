'use client';

import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Users, X, AlertCircle } from 'lucide-react';
import { AdminLayout } from '@/components/admin/admin-layout';
import { AuthGuard } from '@/components/admin/auth-guard';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/ui/file-upload';
import { useState } from 'react';
import { useOpportunities } from '@/hooks/use-opportunities';
import { useAdminOpportunities } from '@/hooks/use-admin-opportunities';
import { CardSkeleton } from '@/components/ui/skeleton';

export default function AdminOpportunitiesPage() {
  const { data: opportunities, isLoading, error } = useOpportunities();
  const { deleteOpportunity, isDeleting } = useAdminOpportunities();
  const [selectedOpportunity, setSelectedOpportunity] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette opportunité ?')) {
      deleteOpportunity(id);
    }
  };

  const handleApplicationUpload = async (file: File) => {
    console.log('Uploading application:', file.name);
    await new Promise(resolve => setTimeout(resolve, 1500));
    alert(`Candidature "${file.name}" uploadée avec succès !`);
    setSelectedOpportunity(null);
  };

  return (
    <AuthGuard>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Opportunités</h1>
              <p className="mt-1 text-sm text-gray-600">Gérer les offres d'emploi et consultances</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle opportunité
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
              <p className="text-muted-foreground">Impossible de charger les opportunités</p>
            </div>
          ) : (opportunities && opportunities.length > 0) ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date limite</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {opportunities.map((opp, index) => (
                    <motion.tr 
                      key={opp.id} 
                      initial={{ opacity: 0, x: -20 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      transition={{ delay: index * 0.05 }} 
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{opp.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 capitalize">{opp.type}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {opp.deadline ? new Date(opp.deadline).toLocaleDateString('fr-FR') : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${opp.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {opp.is_active ? 'Ouvert' : 'Fermé'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <button 
                          onClick={() => setSelectedOpportunity(opp.id)}
                          className="text-primary hover:text-primary/80 mr-3"
                          title="Voir les candidatures"
                        >
                          <Users className="h-4 w-4" />
                        </button>
                        <button className="text-primary hover:text-primary/80 mr-3"><Edit className="h-4 w-4" /></button>
                        <button 
                          onClick={() => handleDelete(opp.id)}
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
              <p className="text-muted-foreground">Aucune opportunité disponible</p>
            </div>
          )}

          {/* Modal d'upload de candidature */}
          {selectedOpportunity && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Ajouter une candidature - {opportunities?.find(o => o.id === selectedOpportunity)?.title}
                  </h3>
                  <button
                    onClick={() => setSelectedOpportunity(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <FileUpload
                  onUpload={handleApplicationUpload}
                  accept=".pdf,.doc,.docx"
                  allowedTypes={['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']}
                  maxSizeMB={5}
                  placeholder="Glissez le CV et lettre de motivation ici"
                />

                <div className="mt-4 flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedOpportunity(null)}
                  >
                    Annuler
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </AdminLayout>
    </AuthGuard>
  );
}