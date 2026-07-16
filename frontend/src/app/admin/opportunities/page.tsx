'use client';

import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Users, X } from 'lucide-react';
import { AdminLayout } from '@/components/admin/admin-layout';
import { AuthGuard } from '@/components/admin/auth-guard';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/ui/file-upload';
import { useState } from 'react';
import { FILE_CONSTRAINTS } from '@/hooks/use-file-upload';

const opportunities = [
  { id: 1, title: 'Consultant Senior en Suivi-Évaluation', type: 'Consultance', deadline: '2024-12-31', status: 'open', applicants: 12 },
  { id: 2, title: 'Chargé d\'Études et de Recherches', type: 'Emploi', deadline: '2024-11-15', status: 'open', applicants: 8 },
  { id: 3, title: 'Stage en Analyse de Données', type: 'Stage', deadline: '2024-10-31', status: 'open', applicants: 5 },
  { id: 4, title: 'Expert en Formation', type: 'Consultance', deadline: '2024-12-01', status: 'closed', applicants: 15 },
];

export default function AdminOpportunitiesPage() {
  const [selectedOpportunity, setSelectedOpportunity] = useState<number | null>(null);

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

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date limite</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Candidatures</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {opportunities.map((opp, index) => (
                <motion.tr key={opp.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{opp.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{opp.type}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{opp.deadline}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${opp.status === 'open' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {opp.status === 'open' ? 'Ouvert' : 'Fermé'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {opp.applicants}
                    </div>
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
                    <button className="text-red-600 hover:text-red-800"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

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
                  Ajouter une candidature - {opportunities.find(o => o.id === selectedOpportunity)?.title}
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
                accept={FILE_CONSTRAINTS.CV.accept}
                allowedTypes={[...FILE_CONSTRAINTS.CV.types]}
                maxSizeMB={FILE_CONSTRAINTS.CV.maxSizeMB}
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
