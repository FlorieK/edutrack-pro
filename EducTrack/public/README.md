# 🎓 EduTrack Pro

Un système moderne de gestion académique développé avec React, TypeScript et Tailwind CSS. EduTrack Pro permet de visualiser et d'analyser les performances des étudiants à travers des tableaux de bord interactifs et des graphiques dynamiques.

![Version](https://img.shields.io/badge/version-2.0-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Fonctionnalités

- 🔐 **Authentification sécurisée** - Connexion avec matricule et prénom
- 📊 **Tableau de bord interactif** - Vue d'ensemble des performances académiques
- 📈 **Visualisations avancées** - Graphiques en barres, camemberts, radar et courbes
- 👨‍🎓 **Gestion des étudiants** - Liste complète avec notes et moyennes
- 📚 **Gestion des matières** - Organisation des différentes matières académiques
- 🏆 **Classement TOP 5** - Affichage des meilleurs étudiants
- ⚙️ **Paramètres personnalisables** - Configuration de l'application
- 📱 **Design responsive** - Interface adaptative pour tous les écrans

## 🎨 Aperçu

L'application propose plusieurs sections :

### Dashboard
- Statistiques générales (nombre d'étudiants, matières, moyenne globale)
- Top 5 des meilleurs étudiants
- Graphiques de performance (barres, camembert, radar, courbes)

### Étudiants
- Tableau récapitulatif avec toutes les informations
- Affichage des notes par matière
- Calcul automatique des moyennes
- Codage couleur selon les performances

### Matières
- Vue en grille des matières disponibles
- Interface moderne avec cartes interactives

## 🛠️ Technologies utilisées

- **React 18** - Bibliothèque JavaScript pour les interfaces utilisateur
- **TypeScript** - Typage statique pour JavaScript
- **Tailwind CSS** - Framework CSS utility-first
- **Recharts** - Bibliothèque de graphiques pour React
- **Lucide React** - Icônes modernes
- **Vite** - Build tool ultra-rapide

## 📋 Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn

## 🚀 Installation

1. Cloner le repository
```bash
git clone https://github.com/FlorieK/edutrack-pro.git
cd edutrack-pro
```

2. Installer les dépendances
```bash
npm install
```

3. Lancer l'application en mode développement
```bash
npm run dev
```

4. Ouvrir votre navigateur à l'adresse `http://localhost:5173`

## 📦 Dépendances principales

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "recharts": "^2.x.x",
  "lucide-react": "^0.x.x"
}
```

## 🏗️ Structure du projet

```
edutrack-pro/
├── src/
│   ├── App.tsx          # Composant principal
│   ├── App.css          # Styles du composant
│   ├── index.css        # Styles globaux
│   └── main.tsx         # Point d'entrée
├── public/              # Fichiers statiques
├── index.html           # Template HTML
├── package.json         # Dépendances et scripts
├── tsconfig.json        # Configuration TypeScript
├── vite.config.ts       # Configuration Vite
└── README.md           # Documentation
```

## 💻 Scripts disponibles

```bash
# Démarrer en mode développement
npm run dev

# Compiler pour la production
npm run build

# Prévisualiser la version de production
npm run preview

# Linter le code
npm run lint
```

## 🎯 Données de démonstration

L'application utilise des données fictives pour la démonstration :

**Étudiants** : 6 étudiants avec leurs notes dans 5 matières
- Mathématiques
- Physique
- Informatique
- Français
- Anglais

**Connexion test** :
- Matricule : `2024001` (ou n'importe quel matricule)
- Prénom : `Jean` (ou n'importe quel prénom)

## 🎨 Palette de couleurs

Le thème violet moderne utilise principalement :
- Violet principal : `#4c00b4`
- Violet secondaire : `#7c3aed`
- Violet clair : `#a78bfa`
- Indigo : Dégradés du violet vers l'indigo

## 📱 Responsive Design

L'application est entièrement responsive avec des breakpoints pour :
- Mobile : < 768px
- Tablette : 768px - 1024px
- Desktop : > 1024px

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Auxane - [@FlorieK](https://github.com/@FlorieK)

## 🙏 Remerciements

- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Lucide Icons](https://lucide.dev/)

---

⭐ N'oubliez pas de mettre une étoile si ce projet vous a aidé !