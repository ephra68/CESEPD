'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, FileText, Briefcase, Users, GraduationCap, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SearchResult {
  id: string;
  type: 'service' | 'publication' | 'opportunity' | 'training' | 'project';
  title: string;
  description: string;
  url: string;
}

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

// Données de recherche (à connecter au backend)
const searchData: SearchResult[] = [
  {
    id: '1',
    type: 'service',
    title: 'Suivi-Évaluation',
    description: 'Cadres logiques, indicateurs, évaluations',
    url: '/services/suivi-evaluation'
  },
  {
    id: '2',
    type: 'service',
    title: 'Analyse de Données',
    description: 'Power BI, SPSS, Stata, R',
    url: '/services/analyse-donnees'
  },
  {
    id: '3',
    type: 'publication',
    title: 'Rapport d\'Évaluation 2024',
    description: 'Évaluation annuelle des programmes',
    url: '/publications'
  },
  {
    id: '4',
    type: 'opportunity',
    title: 'Consultant Senior en Suivi-Évaluation',
    description: 'Poste basé à N\'Djamena',
    url: '/opportunites'
  },
  {
    id: '5',
    type: 'training',
    title: 'Formation KoboToolbox',
    description: 'Collecte de données mobile',
    url: '/formations'
  },
];

const typeIcons = {
  service: Briefcase,
  publication: FileText,
  opportunity: Briefcase,
  training: GraduationCap,
  project: MapPin,
};

const typeLabels = {
  service: 'Service',
  publication: 'Publication',
  opportunity: 'Opportunité',
  training: 'Formation',
  project: 'Projet',
};

export function SearchDialog({ isOpen, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    if (query.length > 0) {
      const filtered = searchData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
      setResults([]);
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleResultClick = (url: string) => {
    window.location.href = url;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
          >
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[600px] flex flex-col">
              {/* Search Input */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Rechercher..."
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    autoFocus
                  />
                  {query && (
                    <button
                      onClick={() => setQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Results */}
              <div className="flex-1 overflow-y-auto p-4">
                {query.length > 0 && results.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-500">Aucun résultat pour "{query}"</p>
                  </div>
                )}

                {results.length > 0 && (
                  <div className="space-y-2">
                    {results.map((result, index) => {
                      const Icon = typeIcons[result.type];
                      return (
                        <motion.button
                          key={result.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => handleResultClick(result.url)}
                          className="w-full text-left p-4 rounded-lg hover:bg-gray-50 transition-colors flex items-start gap-3"
                        >
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium text-gray-900 truncate">{result.title}</h3>
                              <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full shrink-0">
                                {typeLabels[result.type]}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500 line-clamp-1">{result.description}</p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {query.length === 0 && (
                  <div className="text-center py-12">
                    <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Commencez à taper pour rechercher</p>
                    <p className="text-sm text-gray-400 mt-2">
                      Services, publications, opportunités, formations...
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>
                    {results.length > 0 && `${results.length} résultat(s)`}
                  </span>
                  <span>
                    Appuyez sur <kbd className="px-2 py-1 bg-white border border-gray-300 rounded text-xs">ESC</kbd> pour fermer
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}