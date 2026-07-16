'use client';

import { motion } from 'framer-motion';
import { Users, FileText, Briefcase, Calendar, MessageSquare, Eye, TrendingUp, AlertCircle } from 'lucide-react';
import { AdminLayout } from '@/components/admin/admin-layout';
import { useAuth } from '@/hooks/use-auth';
import { useAdminStats } from '@/hooks/use-admin-stats';
import { useEffect } from 'react';
import { BarChart, StatCard } from '@/components/features/charts';

export default function AdminDashboardPage() {
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const { data: stats, isLoading: statsLoading, error: statsError } = useAdminStats();

  // Rediriger vers login si non authentifié
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      window.location.href = '/admin';
    }
  }, [isAuthenticated, authLoading]);

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  // Données par défaut si pas de stats
  const defaultStats = {
    services: 0,
    publications: 0,
    opportunities: 0,
    trainings: 0,
    team: 0,
    messages: 0,
    projects: { in_progress: 0, completed: 0, upcoming: 0 }
  };

  const displayStats = stats || defaultStats;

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
          {[
            { label: 'Services', value: displayStats.services, icon: Briefcase, color: 'bg-blue-500' },
            { label: 'Publications', value: displayStats.publications, icon: FileText, color: 'bg-green-500' },
            { label: 'Opportunités', value: displayStats.opportunities, icon: Briefcase, color: 'bg-purple-500' },
            { label: 'Formations', value: displayStats.trainings, icon: Calendar, color: 'bg-orange-500' },
            { label: 'Équipe', value: displayStats.team, icon: Users, color: 'bg-pink-500' },
            { label: 'Messages', value: displayStats.messages, icon: MessageSquare, color: 'bg-indigo-500' },
          ].map((stat, index) => {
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
                    <p className="text-3xl font-bold text-gray-900 mt-2">
                      {statsLoading ? '...' : stat.value}
                    </p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                {statsError && (
                  <div className="mt-2 text-xs text-red-500">
                    Erreur de chargement
                  </div>
                )}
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
                { label: 'En cours', value: displayStats.projects.in_progress, color: '#f59e0b' },
                { label: 'Terminés', value: displayStats.projects.completed, color: '#10b981' },
                { label: 'À venir', value: displayStats.projects.upcoming, color: '#3b82f6' },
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