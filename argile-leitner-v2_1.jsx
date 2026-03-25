import { useState, useEffect } from "react";

// ============================================================
// DATA — 120+ flashcards from all resources
// ============================================================
const ALL_CARDS = [
  // ── ARGILE PRODUIT & BUSINESS ─────────────────────────────
  { id: 1, theme: "Argile Produit",
    q: "Quelle est la proposition de valeur principale d'Argile ?",
    a: "Copilote IA des entreprises de travaux pour la rénovation énergétique : détection de prospects, analyse DPE, conception de scénarios, chiffrage du devis et démarches administratives en quelques clics." },
  { id: 2, theme: "Argile Produit",
    q: "Quel est le modèle commercial d'Argile (BtoB, BtoC...) ?",
    a: "BtoBtoC : SaaS vendu aux entreprises de travaux (contractants généraux, réseaux franchisés, artisans RGE, auditeurs, ALEC) qui l'utilisent pour conseiller les particuliers." },
  { id: 3, theme: "Argile Produit",
    q: "Quelles sont les 4 étapes du tunnel commercial couvertes par Argile ?",
    a: "1. Pré-qualification du prospect\n2. Rendez-vous de qualification / visite technique\n3. Étude thermique (< 5 min vs ~45 min sans outil)\n4. Rédaction du devis + démarches administratives" },
  { id: 4, theme: "Argile Produit",
    q: "Qu'est-ce que le 'devis augmenté' d'Argile ?",
    a: "Il intègre photos, rapports techniques et étapes administratives pour une traçabilité complète du chantier, réduisant délais et litiges entre auditeurs, installateurs et ANAH." },
  { id: 5, theme: "Argile Produit",
    q: "Quelles données open data Argile croise-t-il ?",
    a: "Adresse + cadastre + GeoPF + BDNB + historique DPE + audits + bases de maintenance de chaudières + données collectivités → estimation automatique du DPE sans diagnostic préalable." },
  { id: 6, theme: "Argile Produit",
    q: "Qui est le fondateur d'Argile ?",
    a: "Pierre-Louis Guhur, docteur en IA, ancien de Normale Sup. A réalisé lui-même la rénovation d'une maison à Villejuif, découvert la complexité du parcours, et créé le 'copilote'." },
  { id: 7, theme: "Argile Produit",
    q: "Quel est le résultat client clé du cas contractant général ?",
    a: "Avant : +50% des commerciaux quittaient le réseau. Après 1 an avec Argile : 90% encore présents, taux de transformation en forte croissance, déplacements 100% qualifiés." },
  { id: 8, theme: "Argile Produit",
    q: "Qu'est-ce que SimulRénov.fr ?",
    a: "Simulateur gratuit co-développé par Dorémi & Argile : scénarios de travaux, coût estimé, aides mobilisables, impact énergétique en 1 clic. +10 000 simulations depuis nov. 2024." },
  { id: 9, theme: "Argile Produit",
    q: "Quel est le moteur thermique d'Argile ?",
    a: "Moteur 3-CL : calcule les déperditions thermiques d'un logement à partir d'une simple adresse ou d'une visite, pour dimensionner automatiquement la PAC ou les travaux d'isolation nécessaires." },
  { id: 10, theme: "Argile Produit",
    q: "Comment Argile prédit le DPE d'un logement sans diagnostic ?",
    a: "Modèle de prédiction géostatistique : croise l'adresse avec les bases de données (cadastre, BDNB, historique DPE voisins) pour estimer la note énergétique avec un taux de fiabilité supérieur dans 50% des cas." },

  // ── GTM STRATÉGIE ─────────────────────────────────────────
  { id: 11, theme: "GTM Stratégie",
    q: "Quels sont les 3 segments clients prioritaires d'Argile (ICP) ?",
    a: "1. Contractants généraux / réseaux franchisés (volume, formation commerciale)\n2. Artisans RGE isolés (gain de temps sur chiffrage)\n3. Auditeurs & ALEC (prescription et conseil)" },
  { id: 12, theme: "GTM Stratégie",
    q: "Quels sont les 5 canaux GTM typiques d'un SaaS BtoB ?",
    a: "1. Outbound (cold email / LinkedIn SDR)\n2. Inbound / content marketing (SEO, cas clients)\n3. Partenariats distributeurs (France Rénov, ALEC, fédérations)\n4. Events sectoriels (Enerj-meeting, Batimat)\n5. Product-led Growth (essai gratuit)" },
  { id: 13, theme: "GTM Stratégie",
    q: "Quels sont les 4 indicateurs GTM funnel à suivre en priorité ?",
    a: "1. MQL → SQL (taux de qualification)\n2. SQL → Demo (taux de prise de RDV)\n3. Demo → Closed Won (taux de closing)\n4. Time to Value (délai avant 1ère valeur perçue)" },
  { id: 14, theme: "GTM Stratégie",
    q: "Qu'est-ce qu'un ICP (Ideal Customer Profile) ? Quels critères pour Argile ?",
    a: "Portrait du client idéal. Pour Argile : taille réseau (>5 commerciaux), zone géographique, volume chantiers/an, maturité digitale, dépendance aux aides (CEE/MaPrimeRénov'), profil RGE." },
  { id: 15, theme: "GTM Stratégie",
    q: "Quelle est la différence entre ARR, MRR et Churn ?",
    a: "ARR = Annual Recurring Revenue (annuel)\nMRR = Monthly Recurring Revenue (mensuel)\nChurn = taux de résiliation (clients perdus / clients totaux × 100). Objectif < 5 % mensuel pour SaaS B2B." },
  { id: 16, theme: "GTM Stratégie",
    q: "Qu'est-ce que le NPS et pourquoi est-il clé pour Argile ?",
    a: "Net Promoter Score : 'Sur 10, recommanderiez-vous Argile ?' Promoteurs (9-10) − Détracteurs (0-6). Clé car les artisans RGE fonctionnent beaucoup au bouche-à-oreille inter-réseaux." },
  { id: 17, theme: "GTM Stratégie",
    q: "Quelle métrique mesure l'efficacité d'acquisition ? Comment l'optimiser ?",
    a: "CAC (Customer Acquisition Cost) = dépenses sales+marketing / nb nouveaux clients. Optimiser via : meilleure qualification, réduction du cycle de vente, partenariats à faible coût marginal." },
  { id: 18, theme: "GTM Stratégie",
    q: "Qu'est-ce que le LTV/CAC ratio et quel est le seuil sain ?",
    a: "LTV = Lifetime Value (revenus totaux d'un client). Ratio LTV/CAC ≥ 3 est sain. En dessous de 1, le modèle brûle du cash." },
  { id: 19, theme: "GTM Stratégie",
    q: "Quelle est la différence entre Growth Marketing et Marketing Digital classique ?",
    a: "Marketing Digital = notoriété et acquisition (top of funnel). Growth Marketing = couvre tout le cycle AARRR (Acquisition, Activation, Rétention, Recommandation, Revenu) avec expérimentation et data en continu." },
  { id: 20, theme: "GTM Stratégie",
    q: "Qu'est-ce que le framework AARRR (Pirate Metrics) ?",
    a: "Acquisition → Activation → Rétention → Recommandation → Revenu. Permet de cartographier les contenus et actions marketing selon l'étape du cycle de vie client. Utilisé par les startups SaaS." },
  { id: 21, theme: "GTM Stratégie",
    q: "Quelles sont les 12 étapes de la génération de leads B2B SaaS ?",
    a: "1. Définir ICP\n2. Créer buyer personas\n3. SEO/contenu\n4. Lead magnets\n5. Email marketing\n6. Outbound\n7. Social selling LinkedIn\n8. Partenariats\n9. Webinaires\n10. Essai gratuit / freemium\n11. Référencement clients\n12. Suivi et optimisation." },
  { id: 22, theme: "GTM Stratégie",
    q: "Qu'est-ce que le Product-Led Growth (PLG) ? Est-ce applicable à Argile ?",
    a: "Le produit lui-même est le principal vecteur d'acquisition et de rétention (ex: Notion, Slack). Pour Argile : un accès freemium pour 1-2 chantiers pourrait permettre aux artisans de tester avant d'acheter." },

  // ── CONTENT MARKETING SAAS ───────────────────────────────
  { id: 23, theme: "Content Marketing SaaS",
    q: "Qu'est-ce qu'un 'lead magnet' et pourquoi est-ce vital pour Argile ?",
    a: "Document téléchargeable à forte valeur ajoutée (guide, checklist, calculateur ROI) offert contre les coordonnées du visiteur. Pour Argile : 'guide des aides CEE pour artisans RGE' ou 'calculateur d'économies DPE'." },
  { id: 24, theme: "Content Marketing SaaS",
    q: "Pourquoi les articles longs (2000-3000 mots) performent-ils mieux en SaaS ?",
    a: "Selon SEMrush : 3× plus de trafic que les articles courts. Ils se positionnent mieux en SEO, génèrent plus de backlinks, et répondent plus complètement aux intentions de recherche des acheteurs B2B." },
  { id: 25, theme: "Content Marketing SaaS",
    q: "Qu'est-ce que la matrice de contenus (émotionnel/rationnel × conscience/achat) ?",
    a: "4 quadrants : Divertir (émotionnel/conscience), Inspirer (émotionnel/achat), Éduquer (rationnel/conscience), Convaincre (rationnel/achat). Pour Argile : cas clients et démos relèvent du quadrant 'Convaincre'." },
  { id: 26, theme: "Content Marketing SaaS",
    q: "Qu'est-ce que le lead nurturing et comment le mettre en place pour Argile ?",
    a: "Accompagner les leads dans leur parcours d'achat avec des contenus adaptés à leur niveau de maturité. Pour Argile : séquences email post-téléchargement → démo produit → case study → offre d'essai." },
  { id: 27, theme: "Content Marketing SaaS",
    q: "Qu'est-ce que le 'Job To Be Done' (JTBD) et comment l'appliquer chez Argile ?",
    a: "Ce que le client veut vraiment accomplir (ex: 'je veux signer plus de devis sans multiplier les déplacements inutiles'). Chez Argile : structurer le messaging autour des douleurs réelles des artisans RGE." },
  { id: 28, theme: "Content Marketing SaaS",
    q: "Quels types de contenus pour chaque étape du funnel AARRR chez Argile ?",
    a: "Acquisition : blog SEO, guides, posts LinkedIn\nActivation : démo vidéo, tutoriels, FAQ\nRétention : cas clients, webinaires, bonnes pratiques métier\nRecommandation : témoignages, programme parrainage\nRevenu : upsell, QBR" },
  { id: 29, theme: "Content Marketing SaaS",
    q: "Qu'est-ce que le 'social selling' LinkedIn et comment l'utiliser chez Argile ?",
    a: "Utiliser LinkedIn pour créer de la relation avec les prospects avant de vendre : partager du contenu expert sur la rénovation énergétique, commenter les posts de prospects ciblés, approcher via messagerie après engagement." },
  { id: 30, theme: "Content Marketing SaaS",
    q: "Qu'est-ce que le Google EAT et pourquoi est-ce important pour le SEO d'Argile ?",
    a: "Expertise, Authoritativeness, Trustworthiness : les 3 critères Google pour évaluer la qualité d'un site. Argile doit prouver son expertise technique (moteur thermique, CEE) pour bien se positionner sur des requêtes type 'DPE rénovation'." },

  // ── ÉNERGIE RÉNOVATION - FONDAMENTAUX ────────────────────
  { id: 31, theme: "Rénovation Énergétique",
    q: "Qu'est-ce que le DPE et quelles sont ses 7 classes ?",
    a: "Diagnostic de Performance Énergétique. Classes de A (< 70 kWh/m²/an) à G (> 420 kWh/m²/an). Passoires thermiques = F et G. Obligatoire à la vente/location, opposable depuis 2021." },
  { id: 32, theme: "Rénovation Énergétique",
    q: "Quelles sont les principales aides à la rénovation énergétique en France ?",
    a: "1. MaPrimeRénov' (ANAH) — gestes individuels et rénovation globale\n2. CEE (Certificats d'Économies d'Énergie)\n3. Éco-PTZ (prêt à taux zéro)\n4. TVA à 5,5 %\n5. Aides locales collectivités" },
  { id: 33, theme: "Rénovation Énergétique",
    q: "Qu'est-ce qu'un artisan RGE ? Pourquoi est-ce crucial ?",
    a: "Reconnu Garant de l'Environnement : qualification obligatoire pour que le client obtienne MaPrimeRénov' et CEE. Sans RGE, pas d'aides — c'est le sésame commercial du secteur." },
  { id: 34, theme: "Rénovation Énergétique",
    q: "Qu'est-ce que la rénovation globale (vs geste par geste) ?",
    a: "Rénovation globale = plusieurs gestes coordonnés visant au moins 2 classes DPE de gain. Mieux subventionnée (MaPrimeRénov' Parcours accompagné) et plus efficace énergétiquement." },
  { id: 35, theme: "Rénovation Énergétique",
    q: "Qu'est-ce que Mon Accompagnateur Rénov' (MAR) ?",
    a: "Tiers de confiance agréé ANAH obligatoire pour MaPrimeRénov' Parcours accompagné. Conseille le ménage, vérifie la cohérence du projet et valide les travaux. Peut être une ALEC, une collectivité." },
  { id: 36, theme: "Rénovation Énergétique",
    q: "Pourquoi 66% des consommations énergétiques d'un foyer viennent-elles du chauffage ?",
    a: "Le chauffage est de loin le premier poste de consommation d'un logement. C'est pourquoi l'isolation et les systèmes de chauffage performants (PAC) sont les gestes les plus impactants pour réduire la facture." },
  { id: 37, theme: "Rénovation Énergétique",
    q: "L'idéal, c'est combien d'étapes pour réaliser ses travaux de rénovation ?",
    a: "1 ou 2 fois maximum (approche globale). Multiplier les étapes risque des dégradations du bâti, des incompatibilités entre techniques, et des ponts thermiques. Le parcours global est toujours plus efficace." },

  // ── PAC — POMPE À CHALEUR ─────────────────────────────────
  { id: 38, theme: "PAC",
    q: "Comment fonctionne une pompe à chaleur ? Principe physique.",
    a: "Cycle thermodynamique : fluide frigorigène capte les calories d'une source froide (air, eau, sol) via l'évaporateur → compresseur → condenseur délivre la chaleur → détendeur. COP = énergie fournie / énergie consommée." },
  { id: 39, theme: "PAC",
    q: "Quelles sont les 2 sources d'énergie d'une PAC et les modes de restitution ?",
    a: "Sources : AIR (aérothermique) ou SOL/EAU (géothermique / aquathermique).\nRestitution : insufflation d'air (air/air), circulation d'eau dans le logement (plancher chauffant, radiateurs hydrauliques, ventilo-convecteurs, ballon ECS)." },
  { id: 40, theme: "PAC",
    q: "Quels sont les modèles de PAC et que désigne chaque terme ?",
    a: "Air/air ; air/eau ; sol/sol ; sol/eau ; eau/eau ; eau glycolée/eau.\nPremier terme = source du prélèvement. Second terme = mode de transmission dans le logement." },
  { id: 41, theme: "PAC",
    q: "Qu'est-ce que le COP, le SCOP et l'EER ?",
    a: "COP = Coefficient of Performance (rapport chaleur produite / énergie élec consommée) — instantané.\nSCOP = saisonnier sur toute la saison.\nEER = efficacité frigorifique (froid).\nSCOP typique PAC air/eau performante ≥ 3,5." },
  { id: 42, theme: "PAC",
    q: "Fiche CEE BAR-TH-171 : quel équipement ? Conditions principales ?",
    a: "PAC de type air/eau (individuelle), bâtiment résidentiel existant.\nEtas basse température ≥ 126% ; Etas moyenne/haute température ≥ 111%.\nInstallateur RGE. Régulateur classe IV à VIII obligatoire. Note de dimensionnement obligatoire." },
  { id: 43, theme: "PAC",
    q: "Comment se calcule le montant CEE pour BAR-TH-171 (maison individuelle) ?",
    a: "Montant kWhc × facteur surface × facteur zone.\nEx : Etas ≥ 140%, maison 90m², zone H1 → 109 200 × 1 × 1,2 = 131 040 kWhc.\nLes zones : H1 = 1,2 / H2 = 1 / H3 = 0,7." },
  { id: 44, theme: "PAC",
    q: "Quelle est la durée de vie conventionnelle d'une PAC selon la fiche CEE ?",
    a: "17 ans. C'est la durée de vie conventionnelle retenue pour le calcul des kWh cumac (kWh cumulés actualisés sur 17 ans)." },
  { id: 45, theme: "PAC",
    q: "Qu'est-ce que l'efficacité énergétique saisonnière (Etas) d'une PAC ?",
    a: "Rapport (en %) entre l'énergie de chauffage fournie sur une saison et l'énergie électrique consommée. Calculée selon règlement EU 813/2013 (conditions climatiques moyennes). Différente du COP instantané." },
  { id: 46, theme: "PAC",
    q: "Quelle est la contrainte principale pour une PAC air/eau en rénovation ?",
    a: "Nécessite des émetteurs basse température (plancher chauffant ou radiateurs BT ≤ 50°C). Si les radiateurs existants sont haute température, il faut souvent les remplacer — coût additionnel important à intégrer dans le devis." },
  { id: 47, theme: "PAC",
    q: "Pourquoi isoler AVANT d'installer une PAC ?",
    a: "1. PAC moins puissante nécessaire (moins chère)\n2. Meilleure performance de la PAC (eau moins chaude → COP plus élevé)\n3. Évite le surdimensionnement (cycles courts = usure rapide)\n4. Moins d'énergie consommée au final." },
  { id: 48, theme: "PAC",
    q: "Qu'est-ce qu'un bilan thermique et pourquoi est-il obligatoire pour BAR-TH-171 ?",
    a: "Calcul des déperditions du logement (W/K) à la température de base (Tbase). Permet de dimensionner la PAC. Obligatoire pour la fiche CEE : note de dimensionnement remise au bénéficiaire avant ET après travaux." },
  { id: 49, theme: "PAC",
    q: "Qu'est-ce qu'une PAC hybride (BAR-TH-159) ?",
    a: "Association PAC air/eau + chaudière gaz à condensation. La régulation choisit automatiquement le système le plus économique. La chaudière prend le relais quand temp. ext. descend (PAC moins efficace < -5°C)." },
  { id: 50, theme: "PAC",
    q: "Coûts moyens d'installation PAC air/eau vs géothermique ?",
    a: "PAC air/eau (10-12 kW) : matériel ~14 900€ + pose ~2 060€.\nPAC géothermique capteurs verticaux : matériel ~15 480€ + pose ~2 380€ + forage ~10 800€ TTC.\nPAC air/air : matériel ~10 900€ + pose ~2 640€." },
  { id: 51, theme: "PAC",
    q: "Quels sont les fluides frigorigènes et leur impact environnemental ?",
    a: "Le R410A a un pouvoir de réchauffement 2 038 fois supérieur au CO2. En 2022, les fluides frigorigènes des clims ont généré 6× plus d'émissions que le fonctionnement des appareils. Certains sont progressivement interdits." },
  { id: 52, theme: "PAC",
    q: "Quelle est la fréquence d'entretien obligatoire d'une PAC ?",
    a: "Entretien obligatoire tous les 2 ans par un professionnel. Si la PAC contient plus de 2 kg de fluide frigorigène : contrôle annuel d'étanchéité du circuit frigorifique obligatoire." },
  { id: 53, theme: "PAC",
    q: "Qu'est-ce que le géocooling et quelle est sa performance ?",
    a: "Rafraîchissement passif via les capteurs géothermiques, sans utiliser la PAC. Seul le circulateur fonctionne. Performance remarquable : pour 1 kWh électrique consommé, le géocooling produit 30 kWh de froid." },
  { id: 54, theme: "PAC",
    q: "Quelle est la différence entre rafraîchissement et climatisation ?",
    a: "Rafraîchissement = baisse de température de 3 à 4°C.\nClimatisation = maintien d'une température de consigne précise.\nLa différence entre temp. intérieure et extérieure peut être très supérieure à 3-4°C en climatisation." },
  { id: 55, theme: "PAC",
    q: "Quels sont les 3 types de CET (Chauffe-Eau Thermodynamique) aérothermiques ?",
    a: "Sur air ambiant : capte l'air du local où il est installé.\nSur air extrait (VMC) : très performant, temp. constante ~20°C toute l'année.\nSur air extérieur : soumis aux aléas climatiques, performances variables." },
  { id: 56, theme: "PAC",
    q: "Quelle est la certification à rechercher pour une PAC ?",
    a: "Marque NF PAC (NF Électricité Performance pour les CET). Vérifie la conformité aux normes françaises, européennes et internationales et garantit des performances minimales. Liste sur certita.org." },
  { id: 57, theme: "PAC",
    q: "Quel est le stat marché de la PAC en France en 2024 ?",
    a: "67% des équipements de chauffage central individuels vendus en 2024 étaient des PAC. Plus de 1,1 million de PAC vendues. Une PAC aérothermique produit en moyenne 3× plus de chaleur qu'elle ne consomme d'électricité." },

  // ── ISOLATION ─────────────────────────────────────────────
  { id: 58, theme: "Isolation",
    q: "Quelles sont les 4 bonnes raisons d'isoler son logement ?",
    a: "1. Économies : facture chauffage en baisse (66% des conso énergétiques viennent du chauffage)\n2. Confort : température homogène, fin de l'effet paroi froide\n3. Valeur patrimoniale : meilleur classement DPE\n4. Moins d'entretien : moins de risques de condensation" },
  { id: 59, theme: "Isolation",
    q: "Par où s'échappe la chaleur dans une maison non isolée d'avant 1974 ?",
    a: "Toiture : 25-30% (priorité absolue)\nMurs : 20-25%\nParois vitrées : 10-15%\nPlanchers bas : 7-10%\nPonts thermiques : 5-10%" },
  { id: 60, theme: "Isolation",
    q: "Fiche CEE BAR-EN-101 : quel poste ? Résistance thermique minimale ?",
    a: "Isolation de combles perdus ou rampants (toiture).\nR ≥ 7 m²·K/W pour les combles perdus.\nR ≥ 6 m²·K/W pour les rampants.\nC'est le geste le plus rentable thermiquement." },
  { id: 61, theme: "Isolation",
    q: "Qu'est-ce que la résistance thermique R et comment l'interpréter ?",
    a: "R (m²·K/W) = épaisseur (m) / conductivité thermique λ (W/m·K). Plus R est élevé, meilleure est l'isolation. La réglementation fixe des R min par poste (combles, murs, plancher bas)." },
  { id: 62, theme: "Isolation",
    q: "Quels sont les principaux matériaux isolants et leurs valeurs λ typiques ?",
    a: "Laine de verre/roche : λ ≈ 0,032-0,040\nOuate de cellulose : λ ≈ 0,038-0,042\nPolystyrène expansé (EPS) : λ ≈ 0,030-0,038\nLaine de bois : λ ≈ 0,038-0,050\nPolyuréthane : λ ≈ 0,022-0,028 W/m·K" },
  { id: 63, theme: "Isolation",
    q: "Qu'est-ce que l'ITI vs l'ITE pour les murs ?",
    a: "ITI = Isolation Thermique par l'Intérieur : perte de surface habitable, ponts thermiques résiduels, moins chère.\nITE = par l'Extérieur : traite les ponts thermiques, préserve la surface, ravale la façade, plus onéreuse mais plus efficace." },
  { id: 64, theme: "Isolation",
    q: "Qu'est-ce qu'un pont thermique et quel est son impact ?",
    a: "Zone de discontinuité isolante (angle mur/plancher, nez de dalle, linteau) où la chaleur s'échappe. Peut représenter 5-10% des déperditions. Traitement par rupteur de pont thermique ou ITE complète." },
  { id: 65, theme: "Isolation",
    q: "Pourquoi la ventilation est-elle indispensable après une isolation ?",
    a: "Un logement bien isolé est étanche. Il faut renouveler l'air pour évacuer l'humidité et les polluants. Une VMC (Ventilation Mécanique Contrôlée) est la solution idéale. Sinon : risques de condensation et de problèmes de santé." },
  { id: 66, theme: "Isolation",
    q: "Quelle est la bonne recette d'une isolation réussie selon l'ADEME ?",
    a: "1. Ne pas oublier la ventilation (VMC)\n2. Choisir les bons matériaux avec des professionnels expérimentés\n3. Supprimer les entrées d'air parasite (coffrets roulants, portes pièces non chauffées)\n4. Traiter la continuité de l'isolation (pas de ponts thermiques)" },

  // ── CEE DISPOSITIF ────────────────────────────────────────
  { id: 67, theme: "CEE Dispositif",
    q: "Qu'est-ce que le dispositif des Certificats d'Économies d'Énergie (CEE) ?",
    a: "Mécanisme obligatoire : les fournisseurs d'énergie (obligés : EDF, TotalEnergies, Engie…) doivent financer des travaux d'économies d'énergie ou racheter des CEE à d'autres acteurs. Unité = kWh cumac." },
  { id: 68, theme: "CEE Dispositif",
    q: "Qu'est-ce qu'un kWh cumac ?",
    a: "kWh cumulé actualisé : économie d'énergie sur toute la durée de vie de l'équipement, actualisée dans le temps. Base du calcul des forfaits CEE. Ex : une PAC air/eau représente plusieurs centaines de milliers de kWhc." },
  { id: 69, theme: "CEE Dispositif",
    q: "Quelle est la différence entre CEE classiques et CEE précarité énergétique ?",
    a: "CEE précarité = tranche réservée aux ménages aux revenus modestes (critères ANAH). Les obligés doivent en obtenir une part obligatoire. Les primes sont généralement majorées pour ces ménages." },
  { id: 70, theme: "CEE Dispositif",
    q: "Quelles sont les 3 zones climatiques CEE et leur logique ?",
    a: "H1 (nord, altitude) : hivers longs → forfaits CEE élevés (facteur 1,2).\nH2 (centre/ouest) : intermédiaire (facteur 1).\nH3 (sud méditerranéen + DOM) : hivers courts → forfaits plus bas (facteur 0,7)." },
  { id: 71, theme: "CEE Dispositif",
    q: "Qui sont les acteurs du dispositif CEE ?",
    a: "Obligés (EDF, TotalEnergies…) + Délégataires (rachètent des CEE pour obligés) + Éligibles (entreprises RGE qui réalisent travaux) + Bénéficiaires (ménages) + PNCEE (Pôle National qui contrôle et valide les dossiers)." },
  { id: 72, theme: "CEE Dispositif",
    q: "Quelle est LA condition administrative clé pour obtenir des CEE ?",
    a: "La 'date d'engagement' : le devis signé doit être ANTÉRIEUR au début des travaux. Si les travaux commencent avant la signature du devis, aucun CEE ne peut être obtenu. Erreur fréquente et fatale sur le terrain." },
  { id: 73, theme: "CEE Dispositif",
    q: "Comment se fait l'élaboration d'une fiche d'opération standardisée CEE ?",
    a: "4 phases : 1) ATEE élabore les fiches avec l'ADEME\n2) Examen par le coordinateur CEE de l'ADEME et PNCEE\n3) Comité de relecture (ATEE, ADEME, DGEC)\n4) Avis DGEC → arrêté ministériel → publication au JO." },
  { id: 74, theme: "CEE Dispositif",
    q: "Combien de fiches d'opérations standardisées CEE existent ? Combien pour le résidentiel ?",
    a: "221 fiches au total (80ème arrêté). Le secteur résidentiel comporte 56 fiches (BAR = Bâtiment résidentiel). Les fiches BAR-TH-106, 107, 150, 167 (chauffage fossile) ont été supprimées du catalogue." },
  { id: 75, theme: "CEE Dispositif",
    q: "Quelle est la durée d'application de la fiche BAR-TH-171 ?",
    a: "La fiche s'applique aux opérations engagées jusqu'au 31 décembre 2030. Elle est en vigueur depuis la version vA78.4 à compter du 01-01-2026." },
  { id: 76, theme: "CEE Dispositif",
    q: "Quels sont les documents justificatifs spécifiques à BAR-TH-171 ?",
    a: "1. Note de dimensionnement remise au bénéficiaire\n2. Décision de qualification/certification RGE du professionnel\n3. Fiche d'information produit de la PAC (article 3 du Règlement EU 2017/1369)" },
  { id: 77, theme: "CEE Dispositif",
    q: "Qu'est-ce que la fiche BAR-EN-101 (version actualisée 2025) ?",
    a: "Isolation de combles ou de toitures. Version vA64-6 à compter du 01-01-2025. Concerne les bâtiments résidentiels. R ≥ 7 m²·K/W pour combles perdus. Installateur RGE obligatoire." },

  // ── CHIEF OF STAFF / OPS ──────────────────────────────────
  { id: 78, theme: "Chief of Staff & Ops",
    q: "Quels sont les 5 rituels GTM qu'un Chief of Staff doit mettre en place ?",
    a: "1. Weekly pipeline review (SQL en cours)\n2. Monthly revenue forecast\n3. QBR (Quarterly Business Review)\n4. Win/Loss analysis (pourquoi on gagne/perd)\n5. Competitive intelligence update" },
  { id: 79, theme: "Chief of Staff & Ops",
    q: "Qu'est-ce qu'un QBR (Quarterly Business Review) et que doit-il contenir ?",
    a: "Revue trimestrielle avec clients clés : atteinte des objectifs, valeur délivrée, roadmap produit, problèmes à résoudre, renouvellement/upsell. Pour Argile : NPS, chantiers réalisés, ROI client, formation nouveaux commerciaux." },
  { id: 80, theme: "Chief of Staff & Ops",
    q: "Qu'est-ce qu'un OKR ? Comment le différencier d'un KPI ?",
    a: "OKR = Objective + Key Results : ambitieux, qualitatif (O) + mesures concrètes (KR). KPI = indicateur de performance opérationnel continu. OKR guide la direction, KPI mesure la santé courante." },
  { id: 81, theme: "Chief of Staff & Ops",
    q: "Quels KPIs sales suivre pour Argile (early-stage SaaS) ?",
    a: "Nb démos/semaine · Taux démo→trial · Taux trial→payant · ACV (Annual Contract Value) · Time to close · Churn mensuel · Expansion revenue · Pipeline coverage (objectif 3×)" },
  { id: 82, theme: "Chief of Staff & Ops",
    q: "Qu'est-ce que le 'pipeline coverage' et pourquoi viser 3× l'objectif ?",
    a: "Valeur totale du pipeline / objectif de revenus. On vise 3× car statistiquement ~33% des opportunités se closent. En dessous de 2×, risque de manquer les objectifs → signal d'alarme." },
  { id: 83, theme: "Chief of Staff & Ops",
    q: "Comment construire un 'sales playbook' pour Argile ?",
    a: "1. ICP & personas définis\n2. Messaging par segment (douleur → solution)\n3. Séquences d'outreach (email, LinkedIn, téléphone)\n4. Script de discovery call\n5. Objections + réponses\n6. Guide de démo\n7. Cas clients par vertical" },
  { id: 84, theme: "Chief of Staff & Ops",
    q: "Qu'est-ce que l'onboarding client SaaS et pourquoi est-il critique ?",
    a: "Phase d'activation : accompagner le nouveau client à utiliser le produit et atteindre sa 1ère valeur (premier chantier qualifié avec Argile). Un mauvais onboarding = churn précoce. Pour Argile : formation commerciaux + 1er devis réussi." },
  { id: 85, theme: "Chief of Staff & Ops",
    q: "Qu'est-ce qu'un Customer Success Manager (CSM) et son rôle chez Argile ?",
    a: "Responsable du succès et de la rétention des clients existants. Chez Argile : s'assurer que les artisans utilisent vraiment la plateforme, identifient les gains (temps, taux de closing), et renouvellent + recommandent." },
  { id: 86, theme: "Chief of Staff & Ops",
    q: "Quelle est la gouvernance des contenus dans un SaaS B2B ?",
    a: "Un pilote unique (content manager ou Chief of Staff) coordonne toute la production : blog, cas clients, social selling, webinaires. Éviter les silos entre services (marketing, sales, product) qui produiraient des messages contradictoires." },

  // ── ACTEURS MARCHÉ RÉNOVATION ─────────────────────────────
  { id: 87, theme: "Marché Rénovation",
    q: "Qu'est-ce qu'une ALEC ? Rôle dans l'écosystème Argile ?",
    a: "Agence Locale de l'Énergie et du Climat : conseil neutre aux ménages sur rénovation. Client direct d'Argile ET prescripteur (renvoie des ménages vers les artisans RGE partenaires)." },
  { id: 88, theme: "Marché Rénovation",
    q: "Qu'est-ce que France Rénov' ?",
    a: "Service public de conseil en rénovation énergétique (ADEME + ANAH). Réseau de guichets physiques et portail en ligne. Oriente les ménages vers les aides et les professionnels. Partenaire potentiel d'Argile." },
  { id: 89, theme: "Marché Rénovation",
    q: "Qu'est-ce que l'ANAH et quel est son rôle dans MaPrimeRénov' ?",
    a: "Agence Nationale de l'Habitat : finance la rénovation des logements privés. Gère le versement de MaPrimeRénov'. Interlocuteur administratif clé — Argile automatise les démarches ANAH dans son workflow." },
  { id: 90, theme: "Marché Rénovation",
    q: "Qu'est-ce qu'un contractant général en rénovation énergétique ?",
    a: "Entreprise qui prend en charge l'ensemble d'un projet : diagnostic, coordination des corps de métier, suivi de chantier, gestion des aides. Client prioritaire d'Argile pour structurer leurs process commerciaux." },
  { id: 91, theme: "Marché Rénovation",
    q: "Qu'est-ce que l'ADEME et pourquoi est-elle une référence pour Argile ?",
    a: "Agence de la Transition Écologique : finance, accompagne et publie les expertises sur énergie, économie circulaire, bâtiment. Ses guides (PAC, isolation) et fiches CEE sont la source de données techniques d'Argile." },
  { id: 92, theme: "Marché Rénovation",
    q: "Quels sont les principaux concurrents / acteurs du marché du logiciel rénovation ?",
    a: "Dorémi (partenaire SimulRénov.fr) ; Hellio ; Effy ; Kpler (CEE) ; Quotatis (leads artisans) ; HomePilot. Argile se distingue par son moteur IA thermique, le devis augmenté et l'intégration des démarches admin." },

  // ── SaaS SALES PROCESS ────────────────────────────────────
  { id: 93, theme: "Sales Process SaaS",
    q: "Quelles sont les étapes d'un cycle de vente SaaS B2B typique ?",
    a: "1. Prospection / génération de lead\n2. Qualification (BANT : Budget, Authority, Need, Timeline)\n3. Discovery call (comprendre les douleurs)\n4. Démo produit personnalisée\n5. Proposition commerciale\n6. Négociation / objections\n7. Closing\n8. Onboarding" },
  { id: 94, theme: "Sales Process SaaS",
    q: "Qu'est-ce que la méthode BANT ?",
    a: "Budget (le prospect a-t-il les moyens ?) · Authority (est-il décisionnaire ?) · Need (a-t-il un vrai besoin ?) · Timeline (dans quel délai veut-il agir ?). Permet de qualifier rapidement si l'opportunité vaut d'être poursuivie." },
  { id: 95, theme: "Sales Process SaaS",
    q: "Qu'est-ce qu'un SDR (Sales Development Representative) ?",
    a: "Profil commercial qui se concentre sur la prospection et la qualification des leads entrants et sortants. Il passe les opportunités qualifiées à un AE (Account Executive) pour la démo et le closing." },
  { id: 96, theme: "Sales Process SaaS",
    q: "Comment structurer une démo produit efficace pour Argile ?",
    a: "1. Recap des douleurs du prospect (découvertes en discovery)\n2. Show, don't tell : demo avec leur propre adresse\n3. Montrer le gain de temps (devis en 5 min vs 1h)\n4. Montrer les aides calculées automatiquement\n5. Q&A + next step concret" },
  { id: 97, theme: "Sales Process SaaS",
    q: "Quelles sont les 5 principales objections d'un artisan RGE à Argile ?",
    a: "1. 'Trop cher' → ROI : 1 chantier signé de plus couvre l'abonnement\n2. 'Pas le temps de se former' → onboarding en 2h\n3. 'Je gère déjà avec Excel' → montre le taux de transformation × 2\n4. 'Mes clients ne sont pas sur internet' → simulation sur tablette en RDV client\n5. 'Je ne fais que l'installation' → détection de besoins en amont = plus de prospects" },
  { id: 98, theme: "Sales Process SaaS",
    q: "Qu'est-ce que le 'Time to Value' et comment Argile peut-il l'optimiser ?",
    a: "Délai entre la souscription et le moment où le client perçoit la valeur concrète. Pour Argile : objectif = 1er chantier qualifié via la plateforme dans les 7 jours. Template de démarrage, accompagnement onboarding, 1er devis guidé." },
  { id: 99, theme: "Sales Process SaaS",
    q: "Qu'est-ce que l'upsell et le cross-sell en SaaS ? Application chez Argile ?",
    a: "Upsell = upgrade vers un plan supérieur (plus de commerciaux, plus de chantiers/mois).\nCross-sell = module complémentaire.\nArgile : upsell sur volume de dossiers traités ; cross-sell sur module CEE précarité ou module ANAH." },

  // ── RÉGLEMENTATION THERMIQUE & TECHNIQUE ─────────────────
  { id: 100, theme: "Réglementation & Technique",
    q: "Quels types d'émetteurs sont compatibles avec une PAC basse température ?",
    a: "Plancher chauffant (eau < 28°C), plafond chauffant, mur chauffant, ventilo-convecteurs à eau. → Etas à 35°C à considérer pour la fiche CEE BAR-TH-171." },
  { id: 101, theme: "Réglementation & Technique",
    q: "Quels types d'émetteurs impliquent une PAC moyenne/haute température ?",
    a: "Tous les autres types : radiateurs classiques, solutions mixtes (radiateurs + plancher chauffant), radiateurs dits 'basse température' à régime d'eau 45°C. → Etas à 55°C pour la fiche CEE." },
  { id: 102, theme: "Réglementation & Technique",
    q: "Qu'est-ce que le règlement EU 813/2013 et son importance pour les CEE ?",
    a: "Règlement européen définissant les conditions de calcul de l'Etas (efficacité énergétique saisonnière) des PAC selon 3 conditions climatiques (froide, moyenne, chaude). C'est la référence pour les fiches CEE BAR-TH." },
  { id: 103, theme: "Réglementation & Technique",
    q: "Qu'est-ce qu'un régulateur classe IV à VIII et pourquoi est-il obligatoire pour BAR-TH-171 ?",
    a: "Classes définies par la communication UE 2014/C 207/02. Les classes IV-VIII permettent une régulation par sonde extérieure, programmation horaire, ou pièce par pièce. Obligatoire car optimise la performance réelle de la PAC." },
  { id: 104, theme: "Réglementation & Technique",
    q: "Qu'est-ce qu'un système déporté associé à une PAC pour l'ECS ?",
    a: "Dispositif complémentaire permettant à la PAC de produire l'eau chaude sanitaire en plus du chauffage. Doit être de même marque que la PAC. Par dérogation, peut intégrer une résistance électrique de secours ou anti-légionelle." },
  { id: 105, theme: "Réglementation & Technique",
    q: "Quelles opérations ne sont PAS cumulables avec BAR-TH-171 ?",
    a: "BAR-TH-101 (chauffe-eau solaire individuel France métro) · BAR-TH-124 (chauffe-eau solaire individuel Outre-mer) · BAR-TH-143 (système solaire combiné) · BAR-TH-148 (CET à accumulation) · BAR-TH-168 (dispositif solaire thermique)." },

  // ── VOCABULAIRE TECHNIQUE ─────────────────────────────────
  { id: 106, theme: "Vocabulaire Technique",
    q: "Qu'est-ce qu'une VMC et pourquoi est-elle liée à la rénovation ?",
    a: "Ventilation Mécanique Contrôlée : renouvelle l'air du logement de façon contrôlée. Indispensable après une isolation renforcée pour évacuer humidité et polluants. VMC double flux thermodynamique = système hybride avec PAC." },
  { id: 107, theme: "Vocabulaire Technique",
    q: "Quelle est la différence entre une PAC air/eau et un chauffe-eau thermodynamique (CET) ?",
    a: "PAC air/eau = système de chauffage + optionnellement ECS. Puissance de plusieurs kW.\nCET = équipement indépendant dédié uniquement à l'ECS (ballon 150-300L). Puissance 4-6 kW. Beaucoup moins cher à l'installation." },
  { id: 108, theme: "Vocabulaire Technique",
    q: "Qu'est-ce qu'un plancher chauffant hydraulique basse température ?",
    a: "Tubes noyés dans la dalle béton. Eau à 28°C max. Diffuse une chaleur douce et homogène. Compatible PAC basse température (meilleur COP). Pose complexe en rénovation (plus adapté construction neuve)." },
  { id: 109, theme: "Vocabulaire Technique",
    q: "Qu'est-ce que l'éco-conception (règlement EU 2009/125/CE) et son lien avec les CEE ?",
    a: "Directive imposant des standards minimaux de performance énergétique aux équipements. Les fiches CEE ne délivrent des certificats que pour les économies AU-DELÀ de ces standards minimaux de vente." },
  { id: 110, theme: "Vocabulaire Technique",
    q: "Qu'est-ce que la BDNB et son rôle dans le produit Argile ?",
    a: "Base de Données Nationale des Bâtiments : recense les caractéristiques techniques de tous les bâtiments français (surface, année de construction, type de chauffage...). Argile la croise avec le cadastre pour prédire le DPE automatiquement." },
  { id: 111, theme: "Vocabulaire Technique",
    q: "Qu'est-ce que la 'température de base' (Tbase) dans un bilan thermique ?",
    a: "Température extérieure minimale de conception retenue pour le dimensionnement du chauffage. Varie selon la zone climatique (ex: -7°C en H1, -3°C en H3). La PAC doit couvrir les besoins à cette température de base." },
  { id: 112, theme: "Vocabulaire Technique",
    q: "Qu'est-ce que le PNCEE ?",
    a: "Pôle National des Certificats d'Économies d'Énergie : service instructeur des demandes CEE, audite les dossiers, délivre les certificats, contrôle les fraudes. Interlocuteur réglementaire final pour valider les dossiers." },
  { id: 113, theme: "Vocabulaire Technique",
    q: "Qu'est-ce qu'une étude thermique (bilan énergétique) en rénovation ?",
    a: "Calcul des déperditions thermiques du logement par poste (murs, toiture, plancher, fenêtres, ponts thermiques, ventilation). Résultat en W/K → permet de dimensionner les travaux et préconiser le bon scénario de rénovation." },

  // ── PRICING SAAS ─────────────────────────────────────────
  { id: 114, theme: "Pricing SaaS",
    q: "Quels sont les principaux modèles de pricing SaaS ?",
    a: "Flat rate (forfait fixe) · Par utilisateur (per seat) · Par usage (volume de dossiers/chantiers) · Freemium → payant · Tarification par paliers (tiers) · Hybride usage+abonnement." },
  { id: 115, theme: "Pricing SaaS",
    q: "Qu'est-ce que le 'value-based pricing' et pourquoi est-il idéal pour Argile ?",
    a: "Fixer le prix en fonction de la valeur créée pour le client (pas du coût de production). Pour Argile : si la plateforme permet 1 chantier de plus par mois (valeur ~3000€), l'abonnement peut être significatif et justifié." },
  { id: 116, theme: "Pricing SaaS",
    q: "Quels éléments clés mettre sur une page pricing SaaS ?",
    a: "Toutes les fonctionnalités en comparatif · Tarif mensuel ET annuel (économie visible) · Consommation selon usage · Ce que comprend l'abonnement · FAQ sur prix · Moyens de paiement sécurisés · CTA clairs (Essai gratuit, Démo)" },
  { id: 117, theme: "Pricing SaaS",
    q: "Qu'est-ce que l'ACV (Annual Contract Value) ?",
    a: "Valeur annuelle d'un contrat client. Indicateur clé pour mesurer la qualité du pipeline commercial. Permet de calculer l'ARR prévisible et de prioriser les efforts sales selon la taille des deals." },
  { id: 118, theme: "Pricing SaaS",
    q: "Qu'est-ce que le Net Revenue Retention (NRR) ?",
    a: "NRR = (ARR début de période + expansion - churn - contraction) / ARR début × 100. Un NRR > 100% signifie que les clients existants génèrent plus de revenus qu'avant (grâce aux upsells). L'objectif pour un SaaS sain est NRR ≥ 110%." },
  { id: 119, theme: "Pricing SaaS",
    q: "Quelle est la différence entre churn rate volumique et MRR churn ?",
    a: "Churn volumique = % de clients perdus. MRR churn = % de revenus perdus. Un gros client qui part crée un MRR churn élevé mais un churn volumique faible. Les deux métriques sont complémentaires." },

  // ── STRATÉGIE CONTENU AVANCÉE ────────────────────────────
  { id: 120, theme: "Content Marketing SaaS",
    q: "Qu'est-ce qu'un 'content mapping' et comment le construire pour Argile ?",
    a: "Cartographier les contenus selon les étapes du cycle de vie client. Pour Argile : Awareness (blog 'comment réduire sa facture énergie') → Consideration (comparatif logiciels rénovation) → Decision (cas client contractant général) → Retention (newsletter bonnes pratiques CEE)." },
  { id: 121, theme: "Content Marketing SaaS",
    q: "Qu'est-ce que le 'guest blogging' et son intérêt pour Argile ?",
    a: "Publier des articles en tant qu'expert sur des sites tiers (médias sectoriels bâtiment, blogs ALEC, JDN...). Améliore le SEO (backlinks), la notoriété, et l'autorité perçue. Correspond au critère Google EAT 'Authoritativeness'." },
  { id: 122, theme: "Content Marketing SaaS",
    q: "Pourquoi les études de cas clients sont-elles la 'preuve incontestable' en SaaS ?",
    a: "Elles démontrent concrètement que le Job To Be Done est atteint avec des résultats chiffrés (taux de transformation × 2, -90% de temps sur le devis). Elles rassurent les prospects en phase de comparaison ou d'essai." },
  { id: 123, theme: "Content Marketing SaaS",
    q: "Qu'est-ce qu'un webinaire et comment l'utiliser pour générer des leads qualifiés chez Argile ?",
    a: "Conférence en ligne sur un sujet expert (ex: 'Comment maximiser vos CEE en 2026'). Les inscrits sont déjà qualifiés par leur intérêt. Après : séquence email nurturing → démo → offre d'essai. Le replay génère des leads en continu." },
  { id: 124, theme: "Content Marketing SaaS",
    q: "Quelles sont les intentions de recherche SEO et comment les cibler pour Argile ?",
    a: "Informationnelle (comment, pourquoi) : blog, guides. Navigationnelle : page produit. Commerciale : comparatifs, landing pages. Transactionnelle : page pricing, démo. Argile doit couvrir toutes les intentions sur son territoire sémantique rénovation." },
];

const THEMES = [...new Set(ALL_CARDS.map(c => c.theme))];
const THEME_COLORS = {
  "Argile Produit":           { bg: "#1a1a2e", accent: "#e94560", light: "#ff6b8a" },
  "GTM Stratégie":            { bg: "#0f3460", accent: "#f5a623", light: "#ffd166" },
  "Content Marketing SaaS":   { bg: "#1b2838", accent: "#56c596", light: "#8de6be" },
  "Rénovation Énergétique":   { bg: "#16213e", accent: "#0f9b58", light: "#4cd97b" },
  "PAC":                      { bg: "#1a1a2e", accent: "#4cc9f0", light: "#90e0f3" },
  "Isolation":                { bg: "#0d1b2a", accent: "#c77dff", light: "#e0aaff" },
  "CEE Dispositif":           { bg: "#1b2838", accent: "#ff9a00", light: "#ffca66" },
  "Chief of Staff & Ops":     { bg: "#0f3460", accent: "#ef233c", light: "#ff6b84" },
  "Marché Rénovation":        { bg: "#1a1a2e", accent: "#4fb3bf", light: "#8cd8df" },
  "Sales Process SaaS":       { bg: "#1a1a2e", accent: "#a8dadc", light: "#caf0f8" },
  "Réglementation & Technique":{ bg: "#0d1b2a", accent: "#e9c46a", light: "#f4e285" },
  "Vocabulaire Technique":    { bg: "#16213e", accent: "#b5838d", light: "#e5989b" },
  "Pricing SaaS":             { bg: "#1b2838", accent: "#06d6a0", light: "#7efcd8" },
};

function initLeitner(cards) {
  const state = {};
  cards.forEach(c => {
    state[c.id] = { box: 1, nextDate: new Date().toISOString().split("T")[0] };
  });
  return state;
}
function getTodayStr() { return new Date().toISOString().split("T")[0]; }
const BOX_INTERVALS = [0, 1, 2, 4, 8, 16];

export default function App() {
  const [leitner, setLeitner] = useState(() => {
    try {
      const saved = localStorage.getItem("argile_leitner_v3");
      return saved ? JSON.parse(saved) : initLeitner(ALL_CARDS);
    } catch { return initLeitner(ALL_CARDS); }
  });
  const [view, setView] = useState("dashboard");
  const [flipped, setFlipped] = useState(false);
  const [currentCard, setCurrentCard] = useState(null);
  const [queue, setQueue] = useState([]);
  const [sessionDone, setSessionDone] = useState(0);
  const [filterTheme, setFilterTheme] = useState("Tous");
  const [browseIdx, setBrowseIdx] = useState(0);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState("");

  useEffect(() => {
    try { localStorage.setItem("argile_leitner_v3", JSON.stringify(leitner)); } catch {}
    const s = {};
    THEMES.forEach(t => s[t] = { total: 0, mastered: 0 });
    ALL_CARDS.forEach(c => {
      s[c.theme].total++;
      if (leitner[c.id]?.box === 5) s[c.theme].mastered++;
    });
    setStats(s);
  }, [leitner]);

  const today = getTodayStr();
  const dueCards = ALL_CARDS.filter(c => leitner[c.id]?.nextDate <= today);

  function startSession(themeFilter = "Tous") {
    let due = dueCards;
    if (themeFilter !== "Tous") due = due.filter(c => c.theme === themeFilter);
    if (due.length === 0) return;
    const shuffled = [...due].sort(() => Math.random() - 0.5);
    setQueue(shuffled);
    setCurrentCard(shuffled[0]);
    setFlipped(false);
    setSessionDone(0);
    setView("study");
  }

  function answer(correct) {
    if (!currentCard) return;
    const curState = leitner[currentCard.id];
    const curBox = curState.box;
    const newBox = correct ? Math.min(5, curBox + 1) : 1;
    const interval = BOX_INTERVALS[newBox];
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + interval);
    setLeitner(prev => ({
      ...prev,
      [currentCard.id]: { box: newBox, nextDate: nextDate.toISOString().split("T")[0] }
    }));
    const nextQueue = queue.slice(1);
    setSessionDone(d => d + 1);
    if (nextQueue.length === 0) { setView("done"); }
    else { setQueue(nextQueue); setCurrentCard(nextQueue[0]); setFlipped(false); }
  }

  function resetAll() {
    if (window.confirm("Remettre toutes les cartes à zéro ?")) {
      setLeitner(initLeitner(ALL_CARDS));
    }
  }

  const browseFiltered = (() => {
    let cards = filterTheme === "Tous" ? ALL_CARDS : ALL_CARDS.filter(c => c.theme === filterTheme);
    if (search.trim()) {
      const q = search.toLowerCase();
      cards = cards.filter(c => c.q.toLowerCase().includes(q) || c.a.toLowerCase().includes(q));
    }
    return cards;
  })();

  const totalMastered = ALL_CARDS.filter(c => leitner[c.id]?.box === 5).length;
  const totalCards = ALL_CARDS.length;
  const boxCounts = [1,2,3,4,5].map(b => ALL_CARDS.filter(c => leitner[c.id]?.box === b).length);

  // ── STUDY VIEW ────────────────────────────────────────────
  if (view === "study" && currentCard) {
    const col = THEME_COLORS[currentCard.theme] || { bg: "#111", accent: "#fff", light: "#ccc" };
    const total = sessionDone + queue.length;
    return (
      <div style={{ minHeight: "100vh", background: col.bg, fontFamily: "'DM Sans', sans-serif", padding: "20px" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=DM+Mono:wght@400;500&display=swap');
          * { box-sizing: border-box; }
          .flip-card { perspective: 1000px; cursor: pointer; }
          .flip-inner { transition: transform 0.5s; transform-style: preserve-3d; position: relative; }
          .flip-inner.flipped { transform: rotateY(180deg); }
          .flip-front, .flip-back { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
          .flip-back { transform: rotateY(180deg); position: absolute; top: 0; left: 0; right: 0; }
          .btn-c { background: #0f9b58; color: #fff; border: none; padding: 14px 32px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; transition: transform .1s; }
          .btn-c:hover { transform: scale(1.04); }
          .btn-w { background: #e94560; color: #fff; border: none; padding: 14px 32px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; transition: transform .1s; }
          .btn-w:hover { transform: scale(1.04); }
          .btn-ghost { background: transparent; color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.2); padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 13px; font-family: 'DM Sans', sans-serif; }
          kbd { background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px; font-size: 11px; font-family: 'DM Mono', monospace; }
        `}</style>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <button className="btn-ghost" onClick={() => setView("dashboard")}>← Dashboard</button>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: "DM Mono" }}>
              {sessionDone + 1} / {total}
            </div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 99, height: 4, marginBottom: 28 }}>
            <div style={{ background: col.accent, height: 4, borderRadius: 99, width: `${(sessionDone / total) * 100}%`, transition: "width .4s" }} />
          </div>
          <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ background: col.accent + "22", color: col.light, padding: "4px 12px", borderRadius: 99, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>{currentCard.theme.toUpperCase()}</span>
            <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, fontFamily: "DM Mono" }}>Boîte {leitner[currentCard.id]?.box || 1}</span>
          </div>
          <div className="flip-card" onClick={() => setFlipped(f => !f)} style={{ marginBottom: 28 }}>
            <div className={`flip-inner ${flipped ? "flipped" : ""}`}>
              <div className="flip-front" style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${col.accent}44`, borderRadius: 20, padding: "36px 32px", minHeight: 240, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ color: col.accent, fontSize: 11, fontWeight: 700, letterSpacing: 2, marginBottom: 16, fontFamily: "DM Mono" }}>QUESTION</div>
                <div style={{ color: "#fff", fontSize: 20, fontWeight: 700, lineHeight: 1.4 }}>{currentCard.q}</div>
                {!flipped && <div style={{ marginTop: 24, color: "rgba(255,255,255,0.3)", fontSize: 13 }}>Cliquer pour voir la réponse ↓</div>}
              </div>
              <div className="flip-back" style={{ background: `${col.accent}18`, border: `1px solid ${col.accent}88`, borderRadius: 20, padding: "36px 32px", minHeight: 240, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ color: col.light, fontSize: 11, fontWeight: 700, letterSpacing: 2, marginBottom: 16, fontFamily: "DM Mono" }}>RÉPONSE</div>
                <div style={{ color: "#fff", fontSize: 15, fontWeight: 500, lineHeight: 1.7, whiteSpace: "pre-line" }}>{currentCard.a}</div>
              </div>
            </div>
          </div>
          {flipped ? (
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              <button className="btn-w" onClick={() => answer(false)}>✕ À revoir</button>
              <button className="btn-c" onClick={() => answer(true)}>✓ Je savais !</button>
            </div>
          ) : (
            <div style={{ textAlign: "center", color: "rgba(255,255,255,0.25)", fontSize: 13 }}>Retournez la carte pour répondre</div>
          )}
        </div>
      </div>
    );
  }

  if (view === "done") {
    return (
      <div style={{ minHeight: "100vh", background: "#0d1117", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&display=swap');`}</style>
        <div style={{ textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🎯</div>
          <div style={{ color: "#fff", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Session terminée !</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, marginBottom: 32 }}>{sessionDone} cartes révisées</div>
          <button onClick={() => setView("dashboard")} style={{ background: "#f5a623", color: "#000", border: "none", padding: "14px 32px", borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
            Retour au tableau de bord
          </button>
        </div>
      </div>
    );
  }

  // ── BROWSE VIEW ───────────────────────────────────────────
  if (view === "browse") {
    const card = browseFiltered[browseIdx];
    const col = card ? (THEME_COLORS[card.theme] || { bg: "#111", accent: "#fff", light: "#ccc" }) : { bg: "#111", accent: "#fff", light: "#ccc" };
    return (
      <div style={{ minHeight: "100vh", background: "#0d1117", fontFamily: "'DM Sans', sans-serif", padding: 20 }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=DM+Mono:wght@400&display=swap'); * { box-sizing: border-box; } input { outline: none; }`}</style>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <button onClick={() => setView("dashboard")} style={{ background: "transparent", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.2)", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>← Dashboard</button>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "DM Mono" }}>{browseIdx + 1} / {browseFiltered.length}</span>
          </div>
          {/* Search */}
          <input value={search} onChange={e => { setSearch(e.target.value); setBrowseIdx(0); }}
            placeholder="🔍 Rechercher dans les cartes..."
            style={{ width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 16px", color: "#fff", fontSize: 14, marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }} />
          {/* Theme filter */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {["Tous", ...THEMES].map(t => {
              const cnt = t === "Tous" ? ALL_CARDS.length : ALL_CARDS.filter(c => c.theme === t).length;
              return (
                <button key={t} onClick={() => { setFilterTheme(t); setBrowseIdx(0); }}
                  style={{ background: filterTheme === t ? "#f5a623" : "rgba(255,255,255,0.07)", color: filterTheme === t ? "#000" : "rgba(255,255,255,0.6)", border: "none", padding: "5px 12px", borderRadius: 99, fontSize: 11, cursor: "pointer", fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>
                  {t} ({cnt})
                </button>
              );
            })}
          </div>
          {card ? (
            <div style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${col.accent}44`, borderRadius: 20, padding: "28px 24px", marginBottom: 16 }}>
              <div style={{ color: col.accent, fontSize: 11, letterSpacing: 2, fontWeight: 700, fontFamily: "DM Mono", marginBottom: 10 }}>{card.theme.toUpperCase()}</div>
              <div style={{ color: "#fff", fontSize: 17, fontWeight: 700, marginBottom: 18, lineHeight: 1.4 }}>❓ {card.q}</div>
              <div style={{ height: 1, background: "rgba(255,255,255,0.08)", marginBottom: 18 }} />
              <div style={{ color: col.light, fontSize: 11, letterSpacing: 2, fontWeight: 700, fontFamily: "DM Mono", marginBottom: 10 }}>RÉPONSE</div>
              <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, lineHeight: 1.8, whiteSpace: "pre-line" }}>{card.a}</div>
              <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
                <span style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontFamily: "DM Mono" }}>
                  Boîte {leitner[card.id]?.box || 1} · prochain : {leitner[card.id]?.nextDate}
                </span>
                <span style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.3)", padding: "4px 10px", borderRadius: 8, fontSize: 11 }}>
                  #{card.id}/{totalCards}
                </span>
              </div>
            </div>
          ) : (
            <div style={{ color: "rgba(255,255,255,0.4)", textAlign: "center", padding: 40 }}>Aucune carte trouvée</div>
          )}
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button onClick={() => setBrowseIdx(i => Math.max(0, i - 1))} disabled={browseIdx === 0}
              style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.6)", border: "none", padding: "10px 24px", borderRadius: 10, cursor: "pointer", fontSize: 15, opacity: browseIdx === 0 ? 0.4 : 1, fontFamily: "'DM Sans', sans-serif" }}>← Préc.</button>
            <button onClick={() => setBrowseIdx(i => Math.min(browseFiltered.length - 1, i + 1))} disabled={browseIdx >= browseFiltered.length - 1}
              style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.6)", border: "none", padding: "10px 24px", borderRadius: 10, cursor: "pointer", fontSize: 15, opacity: browseIdx >= browseFiltered.length - 1 ? 0.4 : 1, fontFamily: "'DM Sans', sans-serif" }}>Suiv. →</button>
          </div>
        </div>
      </div>
    );
  }

  // ── DASHBOARD ─────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: "#0d1117", fontFamily: "'DM Sans', sans-serif", padding: "24px 16px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        .start-btn { background: linear-gradient(135deg, #f5a623, #e94560); color: #fff; border: none; padding: 13px 24px; border-radius: 14px; font-size: 15px; font-weight: 700; cursor: pointer; width: 100%; letter-spacing: .3px; transition: opacity .15s; font-family: 'DM Sans', sans-serif; }
        .start-btn:hover { opacity: .9; }
        .start-btn:disabled { opacity: .35; cursor: default; }
        .theme-pill { padding: 5px 12px; border-radius: 99px; font-size: 11px; font-weight: 700; cursor: pointer; border: none; transition: all .15s; font-family: 'DM Sans', sans-serif; }
        .card-hover:hover { transform: translateY(-2px); transition: transform .2s; cursor: pointer; }
        .browse-btn { background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.7); border: none; padding: 12px; border-radius: 12px; cursor: pointer; font-size: 14px; font-weight: 600; font-family: 'DM Sans', sans-serif; }
        .browse-btn:hover { background: rgba(255,255,255,0.11); }
      `}</style>
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ color: "#f5a623", fontSize: 11, fontWeight: 700, letterSpacing: 3, fontFamily: "DM Mono", marginBottom: 6 }}>ARGILE ONBOARDING · CHIEF OF STAFF</div>
          <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0, lineHeight: 1.2 }}>Système Leitner 🃏</h1>
          <p style={{ color: "rgba(255,255,255,0.4)", marginTop: 8, fontSize: 14 }}>
            <strong style={{ color: "rgba(255,255,255,0.7)" }}>{totalCards} cartes</strong> · {THEMES.length} thèmes · {dueCards.length} à réviser aujourd'hui · {totalMastered} maîtrisées
          </p>
        </div>

        {/* Progress global */}
        <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "18px 20px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600 }}>Progression globale</span>
            <span style={{ color: "#f5a623", fontSize: 13, fontWeight: 700, fontFamily: "DM Mono" }}>{Math.round(totalMastered / totalCards * 100)}% maîtrisé</span>
          </div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 99, height: 8, marginBottom: 14 }}>
            <div style={{ background: "linear-gradient(90deg, #f5a623, #0f9b58)", height: 8, borderRadius: 99, width: `${totalMastered / totalCards * 100}%`, transition: "width .5s" }} />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[1,2,3,4,5].map(b => (
              <div key={b} style={{ flex: 1, minWidth: 56, background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "8px 6px", textAlign: "center" }}>
                <div style={{ color: ["#e94560","#f5a623","#4cc9f0","#c77dff","#0f9b58"][b-1], fontSize: 17, fontWeight: 700 }}>{boxCounts[b-1]}</div>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, marginTop: 2, fontFamily: "DM Mono" }}>B{b} {["jour","2j","4j","8j","16j"][b-1]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Start session */}
        <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "18px 20px", marginBottom: 20 }}>
          <div style={{ color: "#fff", fontWeight: 700, marginBottom: 10, fontSize: 15 }}>
            🎯 Révision du jour — <span style={{ color: "#f5a623" }}>{dueCards.length} carte{dueCards.length > 1 ? "s" : ""}</span>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
            {["Tous", ...THEMES].map(t => {
              const cnt = t === "Tous" ? dueCards.length : dueCards.filter(c => c.theme === t).length;
              return (
                <button key={t} className="theme-pill"
                  onClick={() => setFilterTheme(t)}
                  style={{ background: filterTheme === t ? "#f5a623" : "rgba(255,255,255,0.07)", color: filterTheme === t ? "#000" : "rgba(255,255,255,0.5)" }}>
                  {t} {cnt > 0 && `(${cnt})`}
                </button>
              );
            })}
          </div>
          <button className="start-btn"
            disabled={dueCards.filter(c => filterTheme === "Tous" || c.theme === filterTheme).length === 0}
            onClick={() => startSession(filterTheme)}>
            ▶ Démarrer la session {filterTheme !== "Tous" ? `— ${filterTheme}` : "(toutes thèmes)"}
          </button>
        </div>

        {/* Themes grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10, marginBottom: 20 }}>
          {THEMES.map(t => {
            const col = THEME_COLORS[t] || { accent: "#fff" };
            const s = stats[t] || { total: 0, mastered: 0 };
            const due = dueCards.filter(c => c.theme === t).length;
            return (
              <div key={t} className="card-hover"
                style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${col.accent}33`, borderRadius: 14, padding: "14px 16px" }}
                onClick={() => { setFilterTheme(t); setBrowseIdx(0); setView("browse"); }}>
                <div style={{ color: col.accent, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, fontFamily: "DM Mono", marginBottom: 6 }}>{t.toUpperCase()}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>{s.mastered}/{s.total}</span>
                  {due > 0 && <span style={{ background: col.accent, color: "#000", padding: "2px 7px", borderRadius: 99, fontSize: 10, fontWeight: 700 }}>{due}</span>}
                </div>
                <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 99, height: 3 }}>
                  <div style={{ background: col.accent, height: 3, borderRadius: 99, width: `${s.mastered / Math.max(s.total, 1) * 100}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Plan hebdo */}
        <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "18px 20px", marginBottom: 20 }}>
          <div style={{ color: "#fff", fontWeight: 700, marginBottom: 14, fontSize: 15 }}>📅 Plan d'apprentissage · 5 semaines avant le 13 avril</div>
          {[
            { week: "Sem. 1 (9–15 mars)", focus: "Argile Produit + Rénovation Énergétique", emoji: "🏗️", done: false },
            { week: "Sem. 2 (16–22 mars)", focus: "PAC (guide ADEME complet) + Isolation", emoji: "🔥", done: false },
            { week: "Sem. 3 (23–29 mars)", focus: "CEE Dispositif + Réglementation & Vocabulaire", emoji: "📜", done: false },
            { week: "Sem. 4 (30 mar–5 avr)", focus: "GTM Stratégie + Content Marketing SaaS + Sales Process", emoji: "📊", done: false },
            { week: "Sem. 5 (6–13 avr)", focus: "Pricing + Chief of Staff + Révision générale + Simulation entretiens", emoji: "🎯", done: false },
          ].map((row, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "9px 0", borderBottom: i < 4 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
              <span style={{ fontSize: 18 }}>{row.emoji}</span>
              <div>
                <div style={{ color: "#f5a623", fontSize: 11, fontWeight: 700, fontFamily: "DM Mono" }}>{row.week}</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 1 }}>{row.focus}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom actions */}
        <div style={{ display: "flex", gap: 10 }}>
          <button className="browse-btn" style={{ flex: 1 }} onClick={() => { setFilterTheme("Tous"); setSearch(""); setBrowseIdx(0); setView("browse"); }}>
            📖 Parcourir les {totalCards} cartes
          </button>
          <button onClick={resetAll}
            style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.3)", border: "1px solid rgba(255,255,255,0.1)", padding: "12px 16px", borderRadius: 12, cursor: "pointer", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>
            Reset
          </button>
        </div>

        <div style={{ marginTop: 20, color: "rgba(255,255,255,0.15)", fontSize: 10, fontFamily: "DM Mono", textAlign: "center" }}>
          Boîte 1: quotidien · 2: +2j · 3: +4j · 4: +8j · 5: +16j — Progression sauvegardée localement
        </div>
      </div>
    </div>
  );
}
