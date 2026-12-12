# Charpente Menuiserie Durand

![alt text](readme-assets/cmdurand.PNG)

Sur ce lien, vous trouverez tout le code lié au site web, au cas où.
En cas de soucis et que je ne puisse plus m'occuper du site, il faudra alors savoir ceci:

- Le site est entièrement développé en Next.js, TypeScript et Tailwind CSS
- Seuls des développeurs React.js/TypeScript qui connaissent et ont un compte sur Github.com sauront utiliser ce code, y'en a à revendre, une petite annonce sur Linkedin et le tour est joué. Sinon sur des sites de freelance comme upwork.com, tu cherches un développeur Next.js/Tailwind CSS. Pas besoin d'un francophone non plus, tout dans le code est en anglais à par le contenu.
- Le nom de domaine est hébergé sur le compte O2switch de Melvyn pour 3 ans en date de Février 2024, voir avec lui pour les identifiants.
- Le site/code est lui hébergé sur Vercel. Les variables d'envirronement (pour le formulaire emailjs entre autre), sont stockées là-bas également, pour protéger la sécurité du site.
- Le formulaire de contact du site fonctionne grâce à emailJS. Je ne peux pas laisser les identifiants ici car ils sont personnels. En cas de soucis un jour, en modifiant le code il est assez simple de basculer le formulaire vers un autre projet/compte emailJS.

Pourquoi Vercel, et pas un cpanel sur O2Switch par exemple?

- J'ai pensé que le site étant nouveau, et qu'il ne devrait pas (au moins dans un premier temps), générer beaucoup de trafic, il n'était pas nécessaire de le faire héberger sur des serveurs privés et que la solution gratuite de Vercel était suffisante pour le moment.

### Pour les futurs développeurs travaillant sur ce site

Vous devez simplement cloner ce repo.
Ensuite, depuis votre terminal, naviguez jusqu'au dossier du projet puis faites:

```
npm install
```

Lancez l'appli avec:

```
npm run dev
```

L'app sera accessible une fois lancée sur votre serveur local (généralement localhost:3000) --> elle ne s'ouvre pas toute seule, il faut aller sur votre navigateur et vous même entrer le nom du port.

### Structure du code

Le site est en Next.js (App Router), TypeScript et Tailwind CSS v4, sans dossier /src. Chaque dossier dit ce qu'il contient:

- `app/` : uniquement les routes (layout, pages, sitemap, robots, écrans d'erreur). Aucune logique dedans.
- `components/layout/` : ce qui entoure toutes les pages (chargeur, barre de navigation, pied de page).
- `components/pages/home/`, `components/pages/services/`, `components/pages/legal/` : les sections de chaque page.
- `components/ui/` : les briques réutilisables (boutons, champs, fenêtre modale, notifications, icônes).
- `constants/` : toutes les données et tous les textes du site (services, navigation, avis, contact, SEO). Pour changer un texte, c'est ici.
- `styles/` : le thème (couleurs, polices, tailles) et les styles de base. Les styles sont des classes Tailwind dans le code, les couleurs viennent uniquement de `styles/theme.css`.
- `contexts/`, `hooks/`, `lib/`, `utils/`, `services/`, `types/`, `config/` : le code technique (animations GSAP, défilement Lenis, envoi du formulaire, lecture des variables d'environnement).
- `public/assets/` : polices, images et vidéos.

Le fichier `MEMORY.md` à la racine résume les choix faits et l'état du projet. Avant de livrer une modification, lancez `npx tsc --noEmit` et `npm run lint`: les deux doivent être à zéro erreur. Node 22 est requis (voir `.nvmrc`).

Les variables d'environnement du formulaire sont `NEXT_PUBLIC_SERVICE_ID`, `NEXT_PUBLIC_TEMPLATE_ID` et `NEXT_PUBLIC_PUBLIC_KEY` (valeurs dans Vercel, lues uniquement dans `config/app.config.ts`).

### Contact

Des questions? Vous pouvez me contacter soit à thomas.augot@hotmail.fr ou par téléphone au +34 645 52 12 46
