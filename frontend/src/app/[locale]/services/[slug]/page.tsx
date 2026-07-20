'use client';

import { ArrowLeft, AlertCircle, BarChart3, LineChart, Map, ClipboardCheck, FileText, GraduationCap, HeadphonesIcon, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { SectionWrapper, Container, SectionTitle } from '@/components/ui/section-wrapper';
import { useServices } from '@/hooks/use-services';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';

const iconMap: Record<string, React.ElementType> = {
  BarChart3,
  LineChart,
  Map,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeadphonesIcon,
};

// Contenu specifique par service
const SERVICE_DETAILS: Record<string, {
  methodology: string[];
  tools: string[];
  useCases: string[];
  detailedDescription: string;
}> = {
  'suivi-evaluation': {
    detailedDescription: "Notre service de suivi-evaluation accompagne les organisations dans la conception et la mise en oeuvre de systemes robustes de mesure de performance. Nous intervenons a toutes les etapes du cycle de projet, de la planification a l'evaluation finale, en garantissant des donnees fiables et des recommandations actionnables.",
    methodology: [
      'Conception de cadres logiques et theories du changement',
      'Elaboration de plans de suivi avec indicateurs SMART',
      "Developpement d'outils de collecte de donnees quantitatives et qualitatives",
      'Evaluations a mi-parcours et evaluations finales',
      "Analyses d'impact et etudes de performance",
      'Renforcement des systemes nationaux de suivi-evaluation',
    ],
    tools: [
      'KoboToolbox / ODK pour la collecte mobile',
      'Power BI / Tableau pour les tableaux de bord',
      'SPSS / Stata / R pour les analyses statistiques',
      'NVivo / MAXQDA pour les analyses qualitatives',
      'DHIS2 pour les donnees sanitaires',
    ],
    useCases: [
      'Evaluation du Programme National de Developpement Sanitaire au Tchad',
      'Systeme de suivi pour un projet WASH multi-regions',
      "Evaluation d'impact d'un programme de securite alimentaire",
      "Cadre de suivi pour un projet d'education finance par l'UE",
    ],
  },
  'analyse-donnees': {
    detailedDescription: "Nous transformons vos donnees brutes en informations strategiques. Grace a des methodes statistiques rigoureuses et des outils de visualisation avances, nous vous aidons a prendre des decisions eclairees et a demontrer l'impact de vos programmes.",
    methodology: [
      'Nettoyage et validation des donnees',
      'Analyses descriptives et inferentielles',
      'Modelisation statistique et econometrique',
      'Visualisation de donnees et tableaux de bord interactifs',
      'Analyse de donnees longitudinales et panel',
      "Traitement de donnees d'enquetes complexes",
    ],
    tools: [
      'Excel avance (VBA, Power Query)',
      'Power BI (DAX, Power Query)',
      'SPSS (modelisation, syntaxe)',
      'Stata (panel data, series temporelles)',
      'R / RStudio (ggplot2, dplyr, shiny)',
      'Python (pandas, matplotlib, scikit-learn)',
    ],
    useCases: [
      'Analyse des donnees de prevalence VIH/SIDA pour le Ministere de la Sante',
      'Tableau de bord de performance pour un programme de developpement rural',
      'Etude statistique des determinants de la pauvrete au Tchad',
      "Analyse d'impact d'un programme de filets sociaux",
    ],
  },
  'sig-cartographie': {
    detailedDescription: "Notre expertise en Systemes d'Information Geographique (SIG) et cartographie vous permet de visualiser, analyser et interpreter vos donnees spatiales. Nous creons des cartes interactives et des atlas qui facilitent la prise de decision et la communication des resultats.",
    methodology: [
      'Collecte de donnees spatiales (GPS, drone, satellite)',
      'Analyse spatiale et geostatistique',
      'Cartographie thematique et atlas',
      'Web mapping et applications SIG interactives',
      'Teledetection et analyse d\'images satellitaires',
      'Gestion de bases de donnees spatiales',
    ],
    tools: [
      'ArcGIS Pro / ArcGIS Online',
      'QGIS (Open Source)',
      'Google Earth Engine',
      'Leaflet / Mapbox pour le web mapping',
      'PostGIS / PostgreSQL',
      'ENVI / ERDAS Imagine pour la teledetection',
    ],
    useCases: [
      "Cartographie des infrastructures educatives a N'Djamena",
      'Atlas de la pauvrete : approche spatiale des disparites regionales',
      "Cartographie des zones a risque d'insecurite alimentaire",
      'Application web de suivi des projets de developpement',
    ],
  },
  'enquetes': {
    detailedDescription: "Nous concevons et realisons des enquetes numeriques de haute qualite, de la planification du questionnaire a la collecte sur le terrain et a l'analyse des donnees. Nos solutions CAPI, CAWI et CATI garantissent des donnees fiables et une collecte efficace.",
    methodology: [
      'Conception de questionnaires (quantitatifs et qualitatifs)',
      "Programmation d'enquetes sur supports mobiles",
      'Formation des enqueteurs et superviseurs',
      'Collecte de donnees terrain (CAPI, CAWI, CATI)',
      'Controle qualite en temps reel',
      'Traitement et analyse des donnees collectees',
    ],
    tools: [
      'KoboToolbox (KoboCollect)',
      'ODK (Open Data Kit)',
      'SurveyCTO',
      'CommCare',
      'CSPro / Census and Survey Processing',
      'Qualtrics / SurveyMonkey',
    ],
    useCases: [
      'Enquete de reference (baseline) pour un projet de securite alimentaire',
      'Enquete de satisfaction aupres des beneficiaires de programmes sociaux',
      'Enquete CAP (Connaissances, Attitudes, Pratiques) en sante',
      'Recensement et cartographie des acteurs du developpement',
    ],
  },
  'etudes': {
    detailedDescription: "Nous realisons des études approfondies pour eclairer la conception, le suivi et l'evaluation de vos projets. Nos etudes de reference, evaluations et recherches-action fournissent des bases factuelles solides pour la prise de decision.",
    methodology: [
      'Etudes de reference (baseline) avec approches mixtes',
      "Evaluations finales (endline) et etudes d'impact",
      'Recherches-action participatives',
      'Etudes de faisabilite et analyses contextuelles',
      'Revues documentaires et meta-analyses',
      "Capitalisation d'experiences et lecons apprises",
    ],
    tools: [
      "Logiciels d'analyse quantitative (SPSS, Stata, R)",
      "Logiciels d'analyse qualitative (NVivo, MAXQDA)",
      'KoboToolbox pour la collecte de donnees',
      'Power BI pour la visualisation',
      'SIG pour les analyses spatiales',
      'Outils participatifs (MARP, focus groups)',
    ],
    useCases: [
      'Etude baseline du Projet de Developpement Rural dans le Mayo-Kebbi',
      "Evaluation finale du Programme d'Appui a l'Education de Base",
      'Recherche-action sur les mecanismes de resilience communautaire',
      "Etude de faisabilite pour un projet d'acces a l'eau potable",
    ],
  },
  'formation': {
    detailedDescription: "Nos programmes de formation sur mesure renforcent les capacites des acteurs du developpement en suivi-evaluation, analyse de donnees et outils numeriques. Nous proposons des formations certifiantes, adaptees aux besoins specifiques de chaque organisation.",
    methodology: [
      'Analyse des besoins en formation',
      'Conception de modules pedagogiques adaptes',
      'Formations presentielle et en ligne (e-learning)',
      'Exercices pratiques sur donnees reelles',
      'Evaluation des acquis et certification',
      'Suivi post-formation et accompagnement',
    ],
    tools: [
      'Plateforme LMS (Moodle, Google Classroom)',
      'KoboToolbox pour les exercices pratiques',
      'Power BI pour les ateliers de visualisation',
      'ArcGIS / QGIS pour les formations SIG',
      'SPSS / R pour les formations statistiques',
      'Outils collaboratifs (Zoom, Miro, Slack)',
    ],
    useCases: [
      'Formation certifiante en suivi-evaluation pour 45 cadres du Ministere du Plan',
      "Atelier Power BI pour les equipes de programme d'ONG internationales",
      'Formation des acteurs locaux a la collecte de donnees avec KoboToolbox',
      'Programme de renforcement des capacites en SIG pour les services techniques',
    ],
  },
  'assistance-technique': {
    detailedDescription: "Notre assistance technique accompagne les organisations dans la conception, la planification et la gestion de leurs projets de developpement. Nous apportons une expertise pointue pour renforcer vos equipes et ameliorer l'efficacite de vos interventions.",
    methodology: [
      'Conception et redaction de projets et propositions',
      'Elaboration de cadres logiques et theories du changement',
      'Mise en place de systemes PMER (Planification, Suivi, Evaluation, Redevabilite)',
      'Planification strategique et operationnelle',
      'Accompagnement a la gestion axee sur les resultats (GAR)',
      'Audit de performance et recommandations',
    ],
    tools: [
      'Cadres logiques et matrices de suivi',
      'Logiciels de gestion de projet (MS Project, Trello, Asana)',
      'Power BI pour les tableaux de bord de suivi',
      'KoboToolbox pour les outils de collecte',
      'SIG pour la planification spatiale',
      'Outils de redaction de propositions (logframe, budget)',
    ],
    useCases: [
      'Appui a la conception du Programme Pays du PNUD Tchad',
      "Assistance technique pour le systeme PMER d'une ONG internationale",
      'Redaction de propositions pour des appels a projets UE et USAID',
      'Accompagnement a la planification strategique d\'un ministere sectoriel',
    ],
  },
};

export default function ServiceDetailPage() {
  const params = useParams();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'fr';
  const slug = params.slug as string;
  const { data: services, isLoading, error } = useServices();

  const service = services?.find(s => s.slug === slug);
  const details = SERVICE_DETAILS[slug];

  if (isLoading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Chargement du service...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error || !service) {
    return (
      <MainLayout>
        <SectionWrapper className="section-padding">
          <Container>
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold mb-4">Service non trouve</h1>
              <p className="text-muted-foreground mb-6">
                Le service que vous recherchez nn'existe pasapos;existe pas ou a ete supprime.
              </p>
              <Link href={`/${locale}/services`}>
                <Button>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour aux services
                </Button>
              </Link>
            </div>
          </Container>
        </SectionWrapper>
      </MainLayout>
    );
  }

  const Icon = service.icon ? iconMap[service.icon] : null;

  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-900" />
        <Container className="relative z-10">
          <Link href={`/${locale}/services`} className="inline-block mb-6">
            <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux services
            </Button>
          </Link>

          <div className="flex items-center gap-4 mb-6">
            {Icon && (
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                <Icon className="h-8 w-8 text-green-400" />
              </div>
            )}
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                {service.name}
              </h1>
              <p className="text-lg text-gray-300 mt-2 max-w-3xl">
                {service.description}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Description detaillee */}
      <SectionWrapper className="section-padding">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionTitle
              title="Notre approche"
              subtitle="Une expertise eprouvee au service de vos projets"
            />
            <p className="text-lg text-muted-foreground leading-relaxed mt-6">
              {details?.detailedDescription || `Notre service de ${service.name.toLowerCase()} vous accompagne dans toutes les etapes de votre projet.`}
            </p>
          </div>
        </Container>
      </SectionWrapper>

      {/* Methodologie */}
      {details?.methodology && (
        <SectionWrapper className="section-padding bg-secondary/50">
          <Container>
            <div className="max-w-4xl mx-auto">
              <SectionTitle
                title="Notre methodologie"
                subtitle="Une approche rigoureuse et eprouvee"
              />
              <div className="grid md:grid-cols-2 gap-4 mt-8">
                {details.methodology.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 bg-card border border-border rounded-lg p-4">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </SectionWrapper>
      )}

      {/* Outils */}
      {details?.tools && (
        <SectionWrapper className="section-padding">
          <Container>
            <div className="max-w-4xl mx-auto">
              <SectionTitle
                title="Outils et technologies"
                subtitle="Les meilleurs outils pour des resultats optimaux"
              />
              <div className="flex flex-wrap gap-3 mt-8">
                {details.tools.map((tool, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-primary/5 border border-primary/10 rounded-full text-sm font-medium text-primary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Container>
        </SectionWrapper>
      )}

      {/* Cas d'usage */}
      {details?.useCases && (
        <SectionWrapper className="section-padding bg-secondary/50">
          <Container>
            <div className="max-w-4xl mx-auto">
              <SectionTitle
                title="Cas d'usage"
                subtitle="Exemples concrets de nos interventions"
              />
              <div className="space-y-4 mt-8">
                {details.useCases.map((useCase, index) => (
                  <div key={index} className="flex items-start gap-3 bg-card border border-border rounded-lg p-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-primary">{index + 1}</span>
                    </div>
                    <span className="text-muted-foreground">{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </SectionWrapper>
      )}

      {/* CTA */}
      <SectionWrapper className="section-padding text-center bg-gradient-to-br from-primary-900 via-primary to-primary-900 text-white">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
            Interesse par notre service {service.name.toLowerCase()} ?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Contactez-nous pour discuter de votre projet et decouvrir comment nous pouvons vous accompagner.
          </p>
          <Link href={`/${locale}/contact`}>
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
              Nous contacter
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </Container>
      </SectionWrapper>
    </MainLayout>
  );
}