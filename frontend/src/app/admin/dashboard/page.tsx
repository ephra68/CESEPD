'use client';

import { motion } from 'framer-motion';
import { Users, FileText, Briefcase, Calendar, MessageSquare, Eye, TrendingUp, AlertCircle } from 'lucide-react';
import { AdminLayout } from '@/components/admin/admin-layout';
import { useAuth } from '@/hooks/use-auth';
import { useEffect } from 'react';
import { BarChart, StatCard } from '@/components/features/charts';

const stats = [
  { label: 'Services', value: 7, icon: Briefcase, color: 'bg-blue-500' },
  { label: 'Publications', value: 12, icon: FileText, color: 'bg-green-500' },
  { label: 'Opportunités', value: 5, icon: Briefcase, color: 'bg-purple-500' },
  { label: 'Formations', value: 6, icon: Calendar, color: 'bg-orange-500' },
  { label: 'Équipe', value: 4, icon: Users, color: 'bg-pink-500' },
  { label: 'Messages', value: 8, icon: MessageSquare, color: 'bg-indigo-500' },
];

const recentActivity = [
  { action: 'Nouveau message de contact', time: 'Il y a 2 heures', type: 'contact' },
  { action: 'Publication ajoutée', time: 'Il y a 5 heures', type: 'publication' },
  { action: 'Opportunité créée', time: 'Il y a 1 jour', type: 'opportunity' },
  { action: 'Formation mise à jour', time: 'Il y a 2 jours', type: 'training' },
];

export default function AdminDashboardPage() {
  const { isAuthenticated, user, isLoading } = useAuth();

  // Rediriger vers login si non authentifié
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      window.location.href = '/admin';
    }
  }, [isAuthenticated, isLoading]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="mt-1 text-sm text-gray-600">
            Bienvenue dans le panneau d'administration CESEPD
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm text-green-600">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span>+12% ce mois</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <BarChart
              title="Projets par statut"
              data={[
                { label: 'En cours', value: 12, color: '#f59e0b' },
                { label: 'Terminés', value: 28, color: '#10b981' },
                { label: 'À venir', value: 5, color: '#3b82f6' },
              ]}
              height={250}
            />
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance mensuelle</h3>
            <div className="space-y-4">
              <StatCard
                title="Nouveaux clients"
                value="24"
                change={{ value: 12, type: 'increase' }}
                icon={<Users className="h-6 w-6 text-white" />}
                color="bg-blue-500"
              />
              <StatCard
                title="Projets livrés"
                value="8"
                change={{ value: 5, type: 'increase' }}
                icon={<FileText className="h-6 w-6 text-white" />}
                color="bg-green-500"
              />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Activité récente</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center">
              <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">Nouvelle publication</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center">
              <Briefcase className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">Nouvelle opportunité</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center">
              <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">Ajouter un membre</p>
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}