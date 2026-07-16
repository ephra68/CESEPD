'use client';

import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Upload, X, FileText } from 'lucide-react';
import { AdminLayout } from '@/components/admin/admin-layout';
import { AuthGuard } from '@/components/admin/auth-guard';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/ui/file-upload';
import { useState } from 'react';
import { FILE_CONSTRAINTS } from '@/hooks/use-file-upload';

const teamMembers = [
  { id: 1, name: 'Dr. Mahamat Saleh', position: 'Directeur Général', email: 'm.saleh@cesepd.com', cv: null },
  { id: 2, name: 'Mme. Fatimé Moussa', position: 'Directrice des Opérations', email: 'f.moussa@cesepd.com', cv: 'cv_moussa.pdf' },
  { id: 3, name: 'M. Djimé Tchari', position: 'Chef de Service Études', email: 'd.tchari@cesepd.com', cv: null },
  { id: 4, name: 'Mme. Amina Touré', position: 'Responsable Formation', email: 'a.toure@cesepd.com', cv: 'cv_toure.pdf' },
];

export default function AdminTeamPage() {
  const [selectedMember, setSelectedMember] = useState<number | null>(null);

  const handleCVUpload = async (file: File) => {
    console.log('Uploading CV:', file.name);
    await new Promise(resolve => setTimeout(resolve, 1500));
    alert(`CV "${file.name}" uploadé avec succès !`);
    setSelectedMember(null);
  };

  return (
    <AuthGuard>
      <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Équipe</h1>
            <p className="mt-1 text-sm text-gray-600">Gérer les membres de l'équipe</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Ajouter un membre
          </Button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un membre..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Poste</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {teamMembers.map((member, index) => (
                <motion.tr key={member.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{member.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{member.position}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{member.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {member.cv ? (
                      <span className="text-green-600 flex items-center gap-1">
                        <FileText className="h-4 w-4" />
                        {member.cv}
                      </span>
                    ) : (
                      <span className="text-gray-400">Aucun CV</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium">
                    <button 
                      onClick={() => setSelectedMember(member.id)}
                      className="text-primary hover:text-primary/80 mr-3"
                      title="Uploader un CV"
                    >
                      <Upload className="h-4 w-4" />
                    </button>
                    <button className="text-primary hover:text-primary/80 mr-3"><Edit className="h-4 w-4" /></button>
                    <button className="text-red-600 hover:text-red-800"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal d'upload de CV */}
        {selectedMember && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Uploader un CV - {teamMembers.find(m => m.id === selectedMember)?.name}
                </h3>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <FileUpload
                onUpload={handleCVUpload}
                accept={FILE_CONSTRAINTS.CV.accept}
                allowedTypes={[...FILE_CONSTRAINTS.CV.types]}
                maxSizeMB={FILE_CONSTRAINTS.CV.maxSizeMB}
                placeholder="Glissez le CV ici ou cliquez pour sélectionner"
              />

              <div className="mt-4 flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setSelectedMember(null)}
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
