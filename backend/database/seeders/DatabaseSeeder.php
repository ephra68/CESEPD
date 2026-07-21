<?php

namespace Database\Seeders;

use App\Models\Contact;
use App\Models\Opportunity;
use App\Models\Partner;
use App\Models\Project;
use App\Models\Publication;
use App\Models\Service;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Models\Training;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin user
        User::create([
            'name' => 'Admin CESEPD',
            'email' => 'admin@cesepd.com',
            'password' => Hash::make('password'),
        ]);

        // Services
        $services = [
            ['slug'=>'suivi-evaluation','name'=>'Suivi-Évaluation','description'=>'Conception de cadres logiques, plans de suivi, indicateurs de performance, évaluations à mi-parcours et finales.','icon'=>'BarChart3','order'=>1],
            ['slug'=>'analyse-donnees','name'=>'Analyse de Données','description'=>'Traitement statistique avancé avec Excel, Power BI, SPSS, Stata, R pour des insights actionnables.','icon'=>'LineChart','order'=>2],
            ['slug'=>'sig-cartographie','name'=>'SIG & Cartographie','description'=>'Solutions de cartographie interactive avec ArcGIS, QGIS et Web Mapping pour la visualisation spatiale.','icon'=>'Map','order'=>3],
            ['slug'=>'enquetes','name'=>'Enquêtes Numériques','description'=>'Collecte de données mobiles avec KoboToolbox, ODK, SurveyCTO.','icon'=>'ClipboardCheck','order'=>4],
            ['slug'=>'etudes','name'=>'Études & Recherches','description'=>'Études de référence, évaluations finales, recherches-action, études de faisabilité.','icon'=>'FileText','order'=>5],
            ['slug'=>'formation','name'=>'Formation & Renforcement','description'=>'Modules de formation sur mesure : suivi-évaluation, KoboToolbox, Power BI, SIG.','icon'=>'GraduationCap','order'=>6],
            ['slug'=>'assistance-technique','name'=>'Assistance Technique','description'=>'Conception de projets, rédaction de propositions, PMER, planification stratégique.','icon'=>'HeadphonesIcon','order'=>7],
        ];
        foreach ($services as $s) { Service::create($s); }

        // Team
        $team = [
            ['first_name'=>'Mahamat','last_name'=>'Saleh','position'=>'Directeur Général','expertise'=>'Suivi-Évaluation, Statistiques','bio'=>'Plus de 15 ans d\'expérience dans le suivi-évaluation.','email'=>'m.saleh@cesepd.com','order'=>1],
            ['first_name'=>'Fatimé','last_name'=>'Moussa','position'=>'Directrice des Opérations','expertise'=>'Gestion de projet, SIG','bio'=>'Experte en gestion de projets et systèmes SIG.','email'=>'f.moussa@cesepd.com','order'=>2],
            ['first_name'=>'Djimé','last_name'=>'Tchari','position'=>'Chef de Service Études','expertise'=>'Études, Recherches','bio'=>'Spécialiste en études de référence et évaluations.','email'=>'d.tchari@cesepd.com','order'=>3],
            ['first_name'=>'Amina','last_name'=>'Touré','position'=>'Responsable Formation','expertise'=>'Renforcement des capacités','bio'=>'Experte en conception de modules de formation.','email'=>'a.toure@cesepd.com','order'=>4],
        ];
        foreach ($team as $t) { TeamMember::create($t); }

        // Publications
        $pubs = [
            ['title'=>'Rapport d\'évaluation du Programme Santé Tchad','slug'=>'rapport-evaluation-sante-tchad','publication_type'=>'Rapport','publication_date'=>'2025-12-15','description'=>'Évaluation finale du Programme National de Développement Sanitaire.','is_active'=>true],
            ['title'=>'Étude d\'impact du Projet WASH','slug'=>'etude-impact-wash','publication_type'=>'Étude','publication_date'=>'2025-10-01','description'=>'Analyse d\'impact sur l\'accès à l\'eau potable.','is_active'=>true],
            ['title'=>'Atlas de la pauvreté au Tchad','slug'=>'atlas-pauvrete-tchad','publication_type'=>'Publication','publication_date'=>'2025-06-20','description'=>'Approche spatiale des disparités régionales.','is_active'=>true],
        ];
        foreach ($pubs as $p) { Publication::create($p); }

        // Trainings
        $trainings = [
            ['title'=>'Formation en Suivi-Évaluation','slug'=>'formation-suivi-evaluation','description'=>'Formation certifiante de 5 jours.','start_date'=>'2026-08-15','end_date'=>'2026-08-19','location'=>'N\'Djamena','max_participants'=>25,'is_active'=>true],
            ['title'=>'Atelier Power BI pour le développement','slug'=>'atelier-power-bi','description'=>'Visualisation de données pour projets.','start_date'=>'2026-09-05','end_date'=>'2026-09-07','location'=>'En ligne','max_participants'=>30,'is_active'=>true],
        ];
        foreach ($trainings as $t) { Training::create($t); }

        // Opportunities
        $opps = [
            ['title'=>'Consultant Expert en Suivi-Évaluation','slug'=>'consultant-se','type'=>'consultancy','location'=>'N\'Djamena','deadline'=>'2026-08-30','description'=>'Appui au système de suivi-évaluation.','is_active'=>true],
            ['title'=>'Stagiaire en Statistiques','slug'=>'stagiaire-stats','type'=>'internship','location'=>'N\'Djamena','deadline'=>'2026-09-15','description'=>'Stage de 3 mois en analyse de données.','is_active'=>true],
        ];
        foreach ($opps as $o) { Opportunity::create($o); }

        // Projects
        $projects = [
            ['title'=>'Évaluation PNUD Tchad','slug'=>'evaluation-pnud','status'=>'completed','location'=>'Tchad','client'=>'PNUD','start_date'=>'2024-01-01','end_date'=>'2024-06-30','description'=>'Évaluation finale du Programme Pays.','is_active'=>true],
            ['title'=>'Cartographie OXFAM','slug'=>'carto-oxfam','status'=>'completed','location'=>'Tchad','client'=>'OXFAM','start_date'=>'2024-03-01','end_date'=>'2024-09-30','description'=>'Cartographie des zones d\'intervention.','is_active'=>true],
        ];
        foreach ($projects as $p) { Project::create($p); }

        // Testimonials
        $tests = [
            ['name'=>'Jean-Pierre Mbaye','position'=>'Coordinateur','organization'=>'PNUD Tchad','content'=>'Le CESEPD a réalisé une évaluation exceptionnelle de notre programme. Leur expertise et connaissance du contexte local ont été déterminantes.','order'=>1],
            ['name'=>'Dr. Sarah Johnson','position'=>'Directrice Pays','organization'=>'OXFAM Tchad','content'=>'Une équipe de consultants hautement professionnels. Leur rapport d\'évaluation finale était exhaustif et leurs recommandations parfaitement actionnables.','order'=>2],
            ['name'=>'Issa Abdelkader','position'=>'Secrétaire Général','organization'=>'Ministère du Plan','content'=>'Le CESEPD nous accompagne depuis plusieurs années. Leur rigueur et leur professionnalisme sont remarquables.','order'=>3],
        ];
        foreach ($tests as $t) { Testimonial::create($t); }

        // Partners
        $partners = [
            ['name'=>'PNUD','website'=>'https://www.undp.org','order'=>1],
            ['name'=>'UNICEF','website'=>'https://www.unicef.org','order'=>2],
            ['name'=>'OXFAM','website'=>'https://www.oxfam.org','order'=>3],
            ['name'=>'Banque Mondiale','website'=>'https://www.worldbank.org','order'=>4],
            ['name'=>'Union Européenne','website'=>'https://europa.eu','order'=>5],
            ['name'=>'USAID','website'=>'https://www.usaid.gov','order'=>6],
            ['name'=>'GIZ','website'=>'https://www.giz.de','order'=>7],
            ['name'=>'AFD','website'=>'https://www.afd.fr','order'=>8],
        ];
        foreach ($partners as $p) { Partner::create($p); }
    }
}
