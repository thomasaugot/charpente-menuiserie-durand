import type { Service } from "@/types/service"

// Every service the company offers, keyed by its URL slug (/services/<slug>).
// Used by the service pages, the sitemap and the "related services" section.
export const services: Record<string, Service> = {
  "charpente-traditionelle": {
    title: "Charpente Traditionnelle",
    description:
      "Chez nous, la Charpente Traditionnelle incarne l'essence même du savoir-faire artisanal. Chaque pièce de bois est choisie avec soin, travaillée avec précision, pour créer des structures robustes et intemporelles. Notre équipe de charpentiers expérimentés met tout son cœur et son expertise dans chaque projet, qu'il s'agisse de la restauration d'une vieille maison de campagne ou de la construction d'une nouvelle demeure. Nous comprenons l'importance de préserver les techniques traditionnelles tout en intégrant les innovations modernes pour garantir des résultats à la fois authentiques et durables.",
    images: [
      "/assets/images/charpente-traditionelle/img1.webp",
      "/assets/images/charpente-traditionelle/img2.webp",
      "/assets/images/charpente-traditionelle/img3.webp",
      "/assets/images/charpente-traditionelle/img4.webp",
      "/assets/images/charpente-traditionelle/img5.webp",
      "/assets/images/charpente-traditionelle/img6.webp",
      "/assets/images/charpente-traditionelle/img7.webp",
      "/assets/images/charpente-traditionelle/img8.webp",
      "/assets/images/charpente-traditionelle/img9.webp",
      "/assets/images/charpente-traditionelle/img10.webp",
      "/assets/images/charpente-traditionelle/img11.webp",
      "/assets/images/charpente-traditionelle/img13.webp",
      "/assets/images/charpente-traditionelle/img14.webp",
      "/assets/images/charpente-traditionelle/img15.webp",
      "/assets/images/charpente-traditionelle/img16.webp",
      "/assets/images/charpente-traditionelle/img17.webp",
      "/assets/images/charpente-traditionelle/img18.webp",
      "/assets/images/charpente-traditionelle/img19.webp",
      "/assets/images/charpente-traditionelle/img20.webp",
      "/assets/images/charpente-traditionelle/img21.webp",
      "/assets/images/charpente-traditionelle/img22.webp",
      "/assets/images/charpente-traditionelle/img23.webp",
      "/assets/images/charpente-traditionelle/img24.webp",
      "/assets/images/charpente-traditionelle/img25.webp",
      "/assets/images/charpente-traditionelle/img26.webp",
      "/assets/images/charpente-traditionelle/img27.webp",
      "/assets/images/charpente-traditionelle/img28.webp",
      "/assets/images/charpente-traditionelle/img29.webp",
      "/assets/images/charpente-traditionelle/img30.webp",
      "/assets/images/charpente-traditionelle/img31.webp",
      "/assets/images/charpente-traditionelle/img32.webp",
      "/assets/images/charpente-traditionelle/img33.webp",
      "/assets/images/charpente-traditionelle/img34.webp",
      "/assets/images/charpente-traditionelle/img35.webp",
      "/assets/images/charpente-traditionelle/img36.webp",
      "/assets/images/charpente-traditionelle/img37.webp",
      "/assets/images/charpente-traditionelle/img38.webp",
      "/assets/images/charpente-traditionelle/img39.webp",
      "/assets/images/charpente-traditionelle/img40.webp",
      "/assets/images/charpente-traditionelle/img41.webp",
      "/assets/images/charpente-traditionelle/img42.webp",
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
    title: "Charpente Industrielle",
    description:
      "Chez nous, la charpente industrielle va bien au-delà de simples structures en bois. C'est notre art, notre passion et notre expertise. Nous nous engageons à fournir à nos clients des solutions innovantes et durables pour leurs projets de construction. Que vous construisiez un entrepôt, un complexe industriel ou tout autre bâtiment nécessitant une charpente solide, nous sommes là pour vous accompagner à chaque étape. Notre équipe hautement qualifiée travaille avec précision et efficacité pour concevoir et installer des charpentes qui répondent aux normes les plus strictes en matière de qualité et de sécurité.",
    images: [
      "/assets/images/charpente-industrielle/img1.webp",
      "/assets/images/charpente-industrielle/img2.webp",
      "/assets/images/charpente-industrielle/img4.webp",
      "/assets/images/charpente-industrielle/img5.webp",
      "/assets/images/charpente-industrielle/img6.webp",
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
        a: "Grâce à la préfabrication en usine, la pose sur chantier est très rapide — souvent quelques jours pour une maison individuelle. Le délai global dépend des plans, de la fabrication et de la disponibilité de nos équipes. Contactez-nous pour un planning précis.",
      },
    ],
  },
  "extension-ou-maison-ossature": {
    title: "Extension / Maison Ossature",
    description:
      "Votre rêve de maison prend forme avec notre expertise en extension et construction à ossature. Nous comprenons que votre maison est bien plus qu'un simple bâtiment : c'est votre refuge, votre havre de paix. L'ossature bois offre une flexibilité de conception incomparable, permettant des espaces lumineux, aérés et personnalisés selon vos besoins et vos goûts. Notre équipe qualifiée travaille en étroite collaboration avec vous à chaque étape du processus, de la conception à la réalisation, pour s'assurer que votre nouvelle extension ou maison correspond parfaitement à votre vision.",
    images: [
      "/assets/images/extension-maison-ossature/img1.webp",
      "/assets/images/extension-maison-ossature/img2.webp",
      "/assets/images/extension-maison-ossature/img3.webp",
      "/assets/images/extension-maison-ossature/img4.webp",
      "/assets/images/extension-maison-ossature/img5.webp",
      "/assets/images/extension-maison-ossature/img6.webp",
      "/assets/images/extension-maison-ossature/img7.webp",
      "/assets/images/extension-maison-ossature/img8.webp",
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
      "Un préau bien conçu offre non seulement une protection contre les intempéries, mais crée également un espace polyvalent et accueillant pour se détendre, se divertir ou simplement profiter de la nature. Notre équipe d'experts travaille avec vous pour concevoir et construire un préau sur mesure qui répond à vos besoins spécifiques et s'intègre harmonieusement à votre environnement. Que vous recherchiez un design contemporain, rustique ou traditionnel, nous mettons à votre disposition notre savoir-faire et notre créativité pour réaliser votre vision.",
    images: [
      "/assets/images/préau/img1.webp",
      "/assets/images/préau/img2.webp",
      "/assets/images/préau/img3.webp",
    ],
    faq: [
      {
        q: "Faut-il une autorisation pour construire un préau ?",
        a: "Oui. Un préau de moins de 20 m² nécessite généralement une déclaration préalable de travaux. Au-delà de 20 m² (ou 40 m² en zone PLU), un permis de construire est requis. Les règles varient selon la commune — renseignez-vous auprès de votre mairie ou contactez-nous.",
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
      "Offrez une protection élégante à votre véhicule avec notre service de construction de carports. Chez Charpente Menuiserie Durand, nous comprenons l'importance de préserver votre voiture des éléments extérieurs tout en ajoutant une touche esthétique à votre propriété. Un carport bien conçu offre non seulement une protection contre les intempéries, mais constitue également un ajout fonctionnel et attrayant à votre espace extérieur. Que vous recherchiez un design moderne, classique ou sur mesure, notre équipe d'experts est là pour vous aider à créer un carport qui répond à vos besoins et s'harmonise avec le style de votre maison.",
    images: [
      "/assets/images/carport/img1.webp",
      "/assets/images/carport/img3.webp",
      "/assets/images/carport/img4.webp",
      "/assets/images/carport/img5.webp",
      "/assets/images/carport/img6.webp",
      "/assets/images/carport/img7.webp",
      "/assets/images/carport/img8.webp",
      "/assets/images/carport/img9.webp",
      "/assets/images/carport/img10.webp",
      "/assets/images/carport/img11.webp",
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
      "Transformez votre espace extérieur en un havre de paix avec nos services de construction de terrasses. Chez Charpente Menuiserie Durand, nous comprenons l'importance d'avoir un espace extérieur fonctionnel et accréditant. Que vous rêviez d'une terrasse en bois chaleureuse et rustique ou d'une terrasse en composite moderne et facile d'entretien, notre équipe d'experts est là pour vous aider à concrétiser votre vision. Nos terrasses sont construites avec des matériaux de haute qualité et des techniques de construction robustes pour assurer leur durabilité et leur longévité.",
    images: [
      "/assets/images/terrasse/img1.webp",
      "/assets/images/terrasse/img2.webp",
      "/assets/images/terrasse/img3.webp",
      "/assets/images/terrasse/img4.webp",
      "/assets/images/terrasse/img5.webp",
      "/assets/images/terrasse/img6.webp",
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
    title: "Aménagement des Combles",
    description:
      "Que vous cherchiez à créer une chambre supplémentaire, un bureau à domicile, une salle de jeux pour les enfants ou tout autre espace fonctionnel, notre équipe expérimentée est là pour vous aider à réaliser votre projet. Nous comprenons l'importance de tirer le meilleur parti de chaque mètre carré de votre maison. Avec notre expertise en charpente et en menuiserie, nous pouvons transformer vos combles en un espace utilisable et confortable, tout en préservant l'intégrité structurelle de votre maison. Nous utilisons des matériaux de haute qualité et des techniques de construction innovantes pour assurer la solidité et la sécurité de chaque projet.",
    images: [
      "/assets/images/aménagement-combles/img1.webp",
      "/assets/images/aménagement-combles/img2.webp",
      "/assets/images/aménagement-combles/img3.webp",
      "/assets/images/aménagement-combles/img4.webp",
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
    title: "Menuiserie Extérieure",
    description:
      "Chez Charpente Menuiserie Durand, notre engagement envers la qualité et l'excellence se reflète dans chaque détail de notre travail. Avec notre service de menuiserie extérieure, nous mettons notre expertise au service de la beauté et de la fonctionnalité de votre espace extérieur. Que vous souhaitiez installer une nouvelle porte d'entrée élégante, des fenêtres sur mesure, des volets en bois traditionnels ou une terrasse en bois, notre équipe qualifiée est là pour réaliser votre vision avec précision et professionnalisme.",
    images: [
      "/assets/images/menuiserie-extérieure/img1.webp",
      "/assets/images/menuiserie-extérieure/img2.webp",
      "/assets/images/menuiserie-extérieure/img3.webp",
      "/assets/images/menuiserie-extérieure/img4.webp",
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
      "Chez Charpente Menuiserie Durand, nous comprenons l'importance d'un bardage de qualité pour protéger et embellir votre maison. Avec notre service de bardage, nous vous offrons une gamme complète de revêtements extérieurs pour répondre à vos besoins spécifiques. Que vous recherchiez un aspect traditionnel avec du bois naturel, une esthétique moderne avec des matériaux composites, ou une solution pratique avec des revêtements en PVC, notre équipe expérimentée est là pour vous conseiller et réaliser votre projet avec expertise.",
    images: [
      "/assets/images/bardage/img1.webp",
      "/assets/images/bardage/img2.webp",
      "/assets/images/bardage/img3.webp",
      "/assets/images/bardage/img4.webp",
      "/assets/images/bardage/img5.webp",
      "/assets/images/bardage/img6.webp",
      "/assets/images/bardage/img7.webp",
      "/assets/images/bardage/img8.webp",
      "/assets/images/bardage/img9.webp",
      "/assets/images/bardage/img10.webp",
    ],
    faq: [
      {
        q: "Quel bois choisir pour un bardage extérieur durable ?",
        a: "Pour un bardage extérieur, nous recommandons le douglas, le mélèze, le red cedar ou le pin traité autoclave classe 3b ou 4. Ces essences résistent naturellement à l'humidité, aux UV et aux champignons. Le choix dépend du rendu esthétique souhaité (naturel, grisonnant, peint) et du budget.",
      },
      {
        q: "Faut-il entretenir un bardage en bois ?",
        a: "Un bardage en bois naturel grisonne harmonieusement avec le temps si non traité — c'est une évolution naturelle très appréciée. Pour conserver la teinte d'origine, une application de lasure ou d'huile tous les 3 à 5 ans est recommandée. Certaines essences comme le red cedar ou le mélèze nécessitent très peu d'entretien.",
      },
      {
        q: "Le bardage améliore-t-il l'isolation thermique de ma maison ?",
        a: "Le bardage seul n'isole pas, mais il est souvent associé à une lame d'air ventilée et à une isolation thermique par l'extérieur (ITE), ce qui améliore considérablement les performances énergétiques du bâtiment. C'est une solution complète pour rénover, protéger et isoler votre façade en une seule opération.",
      },
    ],
  },
  "solivage-porteur": {
    title: "Solivage Porteur (Plancher)",
    description:
      "Que vous envisagiez de construire une nouvelle maison ou de rénover un espace existant, nos experts en solivage porteur sont là pour vous accompagner à chaque étape du processus. Nous commençons par une évaluation approfondie de vos besoins et de la structure de votre bâtiment, afin de concevoir un plan de solivage qui garantit une distribution uniforme de la charge et une solidité optimale. Grâce à notre expérience, nous sommes en mesure de vous proposer une variété de solutions allant des méthodes traditionnelles aux techniques modernes.",
    images: [
      "/assets/images/solivage-porteur/img1.webp",
      "/assets/images/solivage-porteur/img2.webp",
      "/assets/images/solivage-porteur/img3.webp",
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
    title: "Menuiserie Générale",
    description:
      "Que ce soit pour la fabrication sur mesure de meubles, la pose de fenêtres et portes, ou la création d'éléments de décoration intérieure, notre équipe expérimentée met tout son savoir-faire au service de vos projets. Nous comprenons que chaque détail compte, c'est pourquoi nous accordons une attention particulière à la sélection des matériaux et à la précision de la fabrication. Faites confiance à Charpente Menuiserie Durand pour tous vos besoins en menuiserie générale, et laissez-nous transformer votre vision en réalité, avec passion et expertise.",
    images: [
      "/assets/images/menuiserie-générale/img1.webp",
      "/assets/images/menuiserie-générale/img3.webp",
      "/assets/images/menuiserie-générale/img4.webp",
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
