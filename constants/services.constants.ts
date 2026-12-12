import type { Service } from "@/types/service"

// Every service the company offers, keyed by its URL slug (/services/<slug>).
// Used by the service pages, the sitemap and the "related services" section.
export const services: Record<string, Service> = {
  "charpente-traditionelle": {
    title: "Charpente traditionnelle",
    description:
      "Charpentes traditionnelles en bois massif, taillées à l'atelier puis levées et posées par notre équipe. Pour une maison neuve comme pour la rénovation d'une charpente ancienne.",
    images: [
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-01.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-02.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-03.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-04.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-05.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-06.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-07.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-08.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-09.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-10.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-11.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-12.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-13.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-14.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-15.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-16.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-17.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-18.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-19.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-20.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-21.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-22.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-23.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-24.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-25.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-26.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-27.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-28.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-29.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-30.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-31.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-32.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-33.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-34.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-35.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-36.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-37.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-38.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-39.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-40.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-41.webp",
    ],
    faq: [
      {
        q: "Qu'est-ce que la charpente traditionnelle ?",
        a: "La charpente traditionnelle est une structure en bois massif taillée et assemblée à la main par des artisans charpentiers. Contrairement aux fermettes industrielles, chaque pièce est conçue sur mesure (tenons, mortaises, entures) selon les plans de votre maison. Elle offre une grande liberté architecturale, permet l'aménagement des combles et dure plusieurs siècles.",
      },
      {
        q: "Quels sont les avantages de la charpente traditionnelle ?",
        a: "La charpente traditionnelle offre un espace sous toiture exploitable (combles aménageables), une esthétique intemporelle très appréciée, une durée de vie exceptionnelle et une valorisation de votre bien immobilier. Elle s'adapte à tous les styles architecturaux, du contemporain au rustique, et peut être associée à tous types de couverture.",
      },
      {
        q: "Quel est le prix d'une charpente traditionnelle ?",
        a: "Le coût varie selon la surface, la complexité de la toiture (nombre de pans, angles, lucarnes) et les essences de bois. Charpente Menuiserie Durand établit un devis gratuit et détaillé pour chaque projet. Contactez-nous pour une estimation personnalisée à Missillac, Pontchâteau ou partout en Loire-Atlantique.",
      },
      {
        q: "Intervenez-vous en dehors de Missillac pour la charpente ?",
        a: "Oui, nous intervenons sur toute la Loire-Atlantique (44) et le Sud Bretagne : Pontchâteau, Nantes, Saint-Nazaire, La Baule, Donges, Besné, Crossac, Prinquiau et environs. N'hésitez pas à nous contacter pour étudier votre projet, quel que soit l'endroit.",
      },
    ],
  },
  "charpente-industrielle": {
    title: "Charpente industrielle",
    description:
      "Charpentes industrielles (fermettes) pour maisons, hangars, entrepôts et bâtiments professionnels. Nous les posons et les adaptons à votre projet, combles aménageables compris.",
    images: [
      "/assets/images/charpente-industrielle/charpente-industrielle-01.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-02.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-03.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-04.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-05.webp",
    ],
    faq: [
      {
        q: "Quelle est la différence entre charpente traditionnelle et charpente industrielle ?",
        a: "La charpente industrielle est fabriquée en usine sous forme de fermettes préfabriquées, assemblées avec des connecteurs métalliques. Plus économique et rapide à poser, elle est idéale pour les grandes surfaces et bâtiments industriels. La charpente traditionnelle est taillée à la main, offre plus de liberté architecturale et permet d'aménager les combles.",
      },
      {
        q: "La charpente industrielle est-elle solide et durable ?",
        a: "Oui, la charpente industrielle est calculée par des bureaux d'études selon les Eurocodes et les normes parasismiques et climatiques locales. Elle résiste aux charges de neige, de vent et aux surcharges d'exploitation. Bien entretenue, elle dure plusieurs décennies.",
      },
      {
        q: "Pour quels types de bâtiments est adaptée la charpente industrielle ?",
        a: "La charpente industrielle convient parfaitement aux entrepôts logistiques, bâtiments agricoles, hangars, ateliers, grandes surfaces commerciales et maisons individuelles en construction neuve. Elle est la solution la plus utilisée dans la construction neuve grâce à sa rapidité de mise en œuvre.",
      },
      {
        q: "Quel est le délai de pose d'une charpente industrielle ?",
        a: "Grâce à la préfabrication en usine, la pose sur chantier est très rapide, souvent quelques jours pour une maison individuelle. Le délai global dépend des plans, de la fabrication et de la disponibilité de nos équipes. Contactez-nous pour un planning précis.",
      },
    ],
  },
  "extension-ou-maison-ossature": {
    title: "Extension et maison ossature bois",
    description:
      "Agrandissements et maisons à ossature bois, de la structure à la charpente et au bardage. Une construction sèche et rapide, adaptée à votre terrain et à vos plans.",
    images: [
      "/assets/images/extension-maison-ossature/extension-maison-ossature-01.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-02.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-03.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-04.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-05.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-06.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-07.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-08.webp",
    ],
    faq: [
      {
        q: "Faut-il un permis de construire pour une extension en ossature bois ?",
        a: "Oui, dès lors que la surface de plancher créée dépasse 20 m² (ou 40 m² en zone couverte par un PLU), un permis de construire est obligatoire. En dessous, une déclaration préalable de travaux suffit. Notre équipe peut vous orienter dans vos démarches administratives.",
      },
      {
        q: "Quels sont les avantages de l'ossature bois pour une extension ?",
        a: "L'ossature bois est légère (idéale sur une dalle existante), rapide à construire, très performante thermiquement et écologique (matériau biosourcé). Elle offre une grande liberté architecturale et des finitions variées : bardage bois, enduit, zinc. C'est aussi un excellent choix pour les extensions en zone sismique.",
      },
      {
        q: "Combien de temps dure la construction d'une extension en ossature bois ?",
        a: "Selon la surface et la complexité du projet, les travaux durent en général de 2 à 6 mois (fondations comprises). La mise hors d'eau et hors d'air est très rapide avec l'ossature bois, ce qui limite les nuisances sur votre quotidien pendant le chantier.",
      },
      {
        q: "L'ossature bois est-elle adaptée au climat de la Loire-Atlantique ?",
        a: "Oui, l'ossature bois est parfaitement adaptée au climat atlantique. Les bois utilisés (douglas, pin traité) résistent à l'humidité, et les systèmes d'isolation et de pare-pluie garantissent une enveloppe performante. Nous intervenons dans toute la Loire-Atlantique et le Sud Bretagne.",
      },
    ],
  },
  "preau": {
    title: "Préau",
    description:
      "Préaux en bois sur mesure, ouverts ou adossés à la maison, pour abriter une terrasse, un coin repas ou du matériel.",
    images: [
      "/assets/images/preau/preau-01.webp",
      "/assets/images/preau/preau-02.webp",
      "/assets/images/preau/preau-03.webp",
    ],
    faq: [
      {
        q: "Faut-il une autorisation pour construire un préau ?",
        a: "Oui. Un préau de moins de 20 m² nécessite généralement une déclaration préalable de travaux. Au-delà de 20 m² (ou 40 m² en zone PLU), un permis de construire est requis. Les règles varient selon la commune : renseignez-vous auprès de votre mairie ou contactez-nous.",
      },
      {
        q: "Quelle essence de bois choisir pour un préau extérieur ?",
        a: "Nous recommandons le douglas, le mélèze ou le pin traité autoclave classe 4 pour leur durabilité face aux intempéries. Ces essences résistent à l'humidité, aux UV et aux insectes, tout en offrant une belle esthétique naturelle. Elles peuvent être laissées naturelles ou traitées selon vos préférences.",
      },
      {
        q: "Combien coûte un préau en bois sur mesure ?",
        a: "Le prix dépend des dimensions, de l'essence de bois choisie, de la complexité de la toiture et des finitions souhaitées. Charpente Menuiserie Durand réalise des devis gratuits et personnalisés. Contactez-nous à Missillac pour obtenir votre estimation.",
      },
    ],
  },
  "carport": {
    title: "Carport",
    description:
      "Carports en bois pour une ou plusieurs voitures, isolés ou adossés, avec ou sans bardage, dessinés pour s'accorder à votre maison.",
    images: [
      "/assets/images/carport/carport-01.webp",
      "/assets/images/carport/carport-02.webp",
      "/assets/images/carport/carport-03.webp",
      "/assets/images/carport/carport-04.webp",
      "/assets/images/carport/carport-05.webp",
      "/assets/images/carport/carport-06.webp",
      "/assets/images/carport/carport-07.webp",
      "/assets/images/carport/carport-08.webp",
      "/assets/images/carport/carport-09.webp",
      "/assets/images/carport/carport-10.webp",
    ],
    faq: [
      {
        q: "Faut-il un permis de construire pour un carport ?",
        a: "Un carport de moins de 20 m² nécessite seulement une déclaration préalable de travaux. Au-delà de 20 m² (ou 40 m² en zone PLU), un permis de construire est obligatoire. Si votre propriété est proche d'un monument historique ou en zone protégée, des règles spécifiques s'appliquent. Notre équipe peut vous aider dans vos démarches.",
      },
      {
        q: "Quelle est la durée de vie d'un carport en bois ?",
        a: "Un carport en bois traité (pin autoclave, douglas, mélèze) peut durer 30 à 50 ans avec un entretien minimal. La qualité des assemblages et des fondations est déterminante. Nous utilisons des bois sélectionnés et des quincailleries inox ou galvanisées pour garantir la longévité de votre abri.",
      },
      {
        q: "Quelle est la différence entre un carport et un garage ?",
        a: "Un carport est une structure ouverte (sans murs fermés) qui protège le véhicule de la pluie, de la neige et du soleil. Un garage est une construction fermée offrant une sécurité supplémentaire. Le carport est moins coûteux, nécessite moins de démarches administratives et s'intègre plus naturellement au jardin.",
      },
      {
        q: "Peut-on fermer un carport en garage ?",
        a: "Oui, il est possible d'ajouter des panneaux de bardage, des portes ou une porte de garage à un carport existant pour le transformer en espace fermé. Des démarches administratives complémentaires peuvent être nécessaires selon la surface créée. Contactez-nous pour étudier votre projet.",
      },
    ],
  },
  "terrasse": {
    title: "Terrasse",
    description:
      "Terrasses en bois ou en composite, posées sur lambourdes, plots ou fondations selon le terrain.",
    images: [
      "/assets/images/terrasse/terrasse-01.webp",
      "/assets/images/terrasse/terrasse-02.webp",
      "/assets/images/terrasse/terrasse-03.webp",
      "/assets/images/terrasse/terrasse-04.webp",
      "/assets/images/terrasse/terrasse-05.webp",
      "/assets/images/terrasse/terrasse-06.webp",
    ],
    faq: [
      {
        q: "Bois naturel ou composite : que choisir pour sa terrasse ?",
        a: "Le bois naturel (pin traité, douglas, exotique) offre un rendu chaleureux et authentique, mais nécessite un entretien annuel (huile ou lasure). Le composite imite le bois, ne se déforme pas, ne prend pas de gerbes et ne nécessite presque aucun entretien. Le choix dépend de votre budget, de vos préférences esthétiques et du temps que vous souhaitez consacrer à l'entretien.",
      },
      {
        q: "Faut-il une autorisation pour construire une terrasse ?",
        a: "Une terrasse de plain-pied ne nécessite généralement aucune autorisation. En revanche, si la terrasse est surélevée de plus de 60 cm ou dépasse 20 m² de surface, une déclaration préalable peut être requise. Dans certaines communes, des règles spécifiques s'appliquent. Renseignez-vous à la mairie avant de commencer.",
      },
      {
        q: "Combien coûte la pose d'une terrasse en bois ?",
        a: "Le prix dépend de la surface, du type de bois ou de composite choisi, de la complexité du support (plots, lambourdes, fondations) et des finitions. Nous établissons un devis gratuit et précis pour chaque projet. Contactez Charpente Menuiserie Durand pour votre terrasse à Missillac ou en Loire-Atlantique.",
      },
    ],
  },
  "amenagement-des-combles": {
    title: "Aménagement des combles",
    description:
      "Transformation de combles en chambre, bureau ou espace de rangement : renfort de charpente, solivage, plancher et menuiseries.",
    images: [
      "/assets/images/amenagement-combles/amenagement-combles-01.webp",
      "/assets/images/amenagement-combles/amenagement-combles-02.webp",
      "/assets/images/amenagement-combles/amenagement-combles-03.webp",
      "/assets/images/amenagement-combles/amenagement-combles-04.webp",
    ],
    faq: [
      {
        q: "Comment savoir si mes combles sont aménageables ?",
        a: "Pour être aménageables, vos combles doivent avoir une hauteur sous faîtage d'au moins 1,80 m et une pente de toiture supérieure à 30°. La charpente doit être de type traditionnel (ou des fermettes modifiables). Notre équipe peut réaliser un diagnostic gratuit pour évaluer le potentiel de vos combles.",
      },
      {
        q: "Faut-il un permis pour aménager ses combles ?",
        a: "Si l'aménagement crée une surface habitable nouvelle supérieure à 20 m², une déclaration préalable de travaux est nécessaire. Si la surface totale dépasse 150 m², un permis de construire et le recours à un architecte sont obligatoires. Nous vous accompagnons dans ces démarches.",
      },
      {
        q: "Quel est le prix d'un aménagement de combles ?",
        a: "Le coût varie selon la surface, l'état de la charpente, les travaux d'isolation, la pose de velux, les cloisons et l'électricité. Chaque projet est unique. Contactez Charpente Menuiserie Durand pour un devis gratuit et personnalisé en Loire-Atlantique.",
      },
      {
        q: "L'aménagement de combles augmente-t-il la valeur de mon bien ?",
        a: "Oui, transformer des combles perdus en espace habitable crée de la surface utile supplémentaire, ce qui augmente significativement la valeur de votre bien immobilier. C'est l'un des travaux offrant le meilleur retour sur investissement, surtout dans les zones où le prix au m² est élevé.",
      },
    ],
  },
  "menuiserie-exterieure": {
    title: "Menuiserie extérieure",
    description:
      "Portes, fenêtres, volets, pergolas et abris de jardin : fabrication et pose de menuiseries extérieures en bois.",
    images: [
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-01.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-02.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-03.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-04.webp",
    ],
    faq: [
      {
        q: "Quels types de menuiseries extérieures posez-vous ?",
        a: "Nous posons fenêtres, baies vitrées, portes d'entrée, portes de garage, volets battants, volets roulants et stores, principalement en bois et bois/aluminium. Nous travaillons avec des fabricants reconnus pour vous proposer des menuiseries sur mesure ou sur catalogue, selon votre budget.",
      },
      {
        q: "Le remplacement de fenêtres est-il éligible aux aides de l'État ?",
        a: "Oui, le remplacement de fenêtres par des modèles double ou triple vitrage performants peut être éligible à MaPrimeRénov', à l'éco-PTZ ou à la TVA à taux réduit (5,5%). Les conditions dépendent de vos revenus et du type de logement. Renseignez-vous auprès de l'ANAH ou de votre conseiller France Rénov'.",
      },
      {
        q: "Quelle est la durée de vie des fenêtres en bois ?",
        a: "Des fenêtres en bois de qualité, correctement entretenues (peinture ou lasure tous les 5 à 10 ans), peuvent durer 50 ans et plus. Le bois est un excellent isolant thermique et phonique naturel. C'est un matériau pérenne, réparable et recyclable, gage de qualité artisanale.",
      },
    ],
  },
  "bardage": {
    title: "Bardage",
    description:
      "Bardage bois, composite ou PVC pour habiller une maison ossature bois, une extension ou un mur en parpaing.",
    images: [
      "/assets/images/bardage/bardage-01.webp",
      "/assets/images/bardage/bardage-02.webp",
      "/assets/images/bardage/bardage-03.webp",
      "/assets/images/bardage/bardage-04.webp",
      "/assets/images/bardage/bardage-05.webp",
      "/assets/images/bardage/bardage-06.webp",
      "/assets/images/bardage/bardage-07.webp",
      "/assets/images/bardage/bardage-08.webp",
      "/assets/images/bardage/bardage-09.webp",
      "/assets/images/bardage/bardage-10.webp",
    ],
    faq: [
      {
        q: "Quel bois choisir pour un bardage extérieur durable ?",
        a: "Pour un bardage extérieur, nous recommandons le douglas, le mélèze, le red cedar ou le pin traité autoclave classe 3b ou 4. Ces essences résistent naturellement à l'humidité, aux UV et aux champignons. Le choix dépend du rendu esthétique souhaité (naturel, grisonnant, peint) et du budget.",
      },
      {
        q: "Faut-il entretenir un bardage en bois ?",
        a: "Un bardage en bois naturel grisonne harmonieusement avec le temps si non traité : c'est une évolution naturelle très appréciée. Pour conserver la teinte d'origine, une application de lasure ou d'huile tous les 3 à 5 ans est recommandée. Certaines essences comme le red cedar ou le mélèze nécessitent très peu d'entretien.",
      },
      {
        q: "Le bardage améliore-t-il l'isolation thermique de ma maison ?",
        a: "Le bardage seul n'isole pas, mais il est souvent associé à une lame d'air ventilée et à une isolation thermique par l'extérieur (ITE), ce qui améliore considérablement les performances énergétiques du bâtiment. C'est une solution complète pour rénover, protéger et isoler votre façade en une seule opération.",
      },
    ],
  },
  "solivage-porteur": {
    title: "Solivage porteur (plancher)",
    description:
      "Planchers porteurs en solives bois, en neuf ou en rénovation, dimensionnés selon la portée et les charges de votre bâtiment.",
    images: [
      "/assets/images/solivage-porteur/solivage-porteur-01.webp",
      "/assets/images/solivage-porteur/solivage-porteur-02.webp",
      "/assets/images/solivage-porteur/solivage-porteur-03.webp",
    ],
    faq: [
      {
        q: "Comment savoir si mon plancher nécessite un renforcement ?",
        a: "Des planchers qui vibrent excessivement, qui grincent, qui sont inclinés ou qui présentent des fissures dans les cloisons adjacentes peuvent signaler un solivage insuffisant ou dégradé. Notre équipe peut réaliser un diagnostic de votre structure et vous proposer la solution adaptée.",
      },
      {
        q: "Peut-on renforcer un plancher existant sans tout démolir ?",
        a: "Oui, dans la plupart des cas il est possible de renforcer un plancher existant en ajoutant des solives de renfort, des poutrelles métalliques ou des doublages sur les solives en place, sans démolition totale. La solution dépend de l'état de la structure et de la charge à supporter.",
      },
      {
        q: "Combien de temps prend la pose d'un solivage porteur ?",
        a: "La durée dépend de la surface concernée et de la complexité des travaux (accessibilité, état de l'existant). Un renforcement partiel peut prendre de 1 à 5 jours. Nous établissons un planning détaillé après l'étude de votre projet, avec un devis gratuit.",
      },
    ],
  },
  "menuiserie-generale": {
    title: "Menuiserie générale",
    description:
      "Meubles et agencements sur mesure, escaliers, parquets et habillages intérieurs, fabriqués et posés par notre équipe.",
    images: [
      "/assets/images/menuiserie-generale/menuiserie-generale-01.webp",
      "/assets/images/menuiserie-generale/menuiserie-generale-02.webp",
      "/assets/images/menuiserie-generale/menuiserie-generale-03.webp",
    ],
    faq: [
      {
        q: "Réalisez-vous des meubles et aménagements sur mesure ?",
        a: "Oui, nous concevons et fabriquons dans notre atelier tout type d'aménagement sur mesure : dressings, bibliothèques, placards, escaliers, menuiseries intérieures... Chaque pièce est réalisée avec des matériaux sélectionnés et adaptés à votre espace et vos goûts.",
      },
      {
        q: "Quelles essences de bois utilisez-vous pour la menuiserie intérieure ?",
        a: "Nous travaillons principalement le chêne, le hêtre, le frêne, le pin et le mélèze selon les projets et les budgets. Nous vous conseillons sur le meilleur choix en fonction de l'usage, de l'esthétique souhaitée et des contraintes techniques.",
      },
      {
        q: "Intervenez-vous pour de la menuiserie générale en dehors de Missillac ?",
        a: "Oui, nous réalisons des travaux de menuiserie générale sur toute la Loire-Atlantique (44) et le Sud Bretagne : Pontchâteau, Nantes, Saint-Nazaire et les communes environnantes. Contactez-nous pour discuter de votre projet et obtenir un devis gratuit.",
      },
    ],
  },
};

// Slugs in declaration order: drives generateStaticParams, the sitemap and the related cards.
export const slugs: string[] = Object.keys(services);
