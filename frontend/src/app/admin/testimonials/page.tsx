'use client';

import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Star } from 'lucide-react';
import { AdminLayout } from '@/components/admin/admin-layout';
import { AuthGuard } from '@/components/admin/auth-guard';
import { Button } from '@/components/ui/button';

const testimonials = [
  { id: 1, name: 'Jean-Pierre Mbaye', organization: 'PNUD Tchad', rating: 5, status: 'published' },
  { id: 2, name: 'Dr. Sarah Johnson', organization: 'OXFAM Tchad', rating: 5, status: 'published' },
  { id: 3, name: 'M. Issa Abdelkader', organization: 'Ministère du Plan', rating: 5, status: 'published' },
];

export default function AdminTestimonialsPage() {
  return (
    <AuthGuard>
      <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Témoignages</h1>
            <p className="mt-1 text-sm text-gray-600">Gérer les témoignages clients</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Ajouter un témoignage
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Organisation</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {testimonials.map((testimonial, index) => (
                <motion.tr key={testimonial.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{testimonial.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{testimonial.organization}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium">
                    <button className="text-primary hover:text-primary/80 mr-3"><Edit className="h-4 w-4" /></button>
                    <button className="text-red-600 hover:text-red-800"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
    </AuthGuard>
  );
}
