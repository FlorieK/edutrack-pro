import React, { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, RadarChart, Radar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Users, GraduationCap, TrendingUp, Award, User, Lock, LogIn, Menu, X, Home, BookOpen, Settings } from 'lucide-react';
import './index.css';


const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loginData, setLoginData] = useState({ matricule: '', prenom: '' });

  const [etudiants] = useState([
    { id: 1, matricule: '2024001', nom: 'Kouassi', prenom: 'Jean', notes: [15, 16, 14, 17, 15] },
    { id: 2, matricule: '2024002', nom: 'Diallo', prenom: 'Aminata', notes: [18, 19, 17, 18, 19] },
    { id: 3, matricule: '2024003', nom: 'Mensah', prenom: 'Kofi', notes: [12, 13, 14, 13, 12] },
    { id: 4, matricule: '2024004', nom: 'Toure', prenom: 'Fatoumata', notes: [16, 17, 16, 18, 17] },
    { id: 5, matricule: '2024005', nom: 'Adeyemi', prenom: 'Samuel', notes: [14, 15, 13, 16, 14] },
    { id: 6, matricule: '2024006', nom: 'Ndiaye', prenom: 'Aissatou', notes: [17, 18, 19, 18, 17] },
  ]);

  const matieres = [
    { id: 1, libelle: 'Mathématiques' },
    { id: 2, libelle: 'Physique' },
    { id: 3, libelle: 'Informatique' },
    { id: 4, libelle: 'Français' },
    { id: 5, libelle: 'Anglais' },
  ];

 const calculerMoyenne = (notes: number[]): string => {
  return (notes.reduce((a, b) => a + b, 0) / notes.length).toFixed(2);
};


  const etudiantsAvecMoyenne = etudiants.map(etudiant => ({
    ...etudiant,
    moyenne: parseFloat(calculerMoyenne(etudiant.notes))
  })).sort((a, b) => b.moyenne - a.moyenne);

  const top5Etudiants = etudiantsAvecMoyenne.slice(0, 5);

  const barChartData = etudiantsAvecMoyenne.map(e => ({
    nom: `${e.prenom} ${e.nom}`,
    moyenne: e.moyenne
  }));

  const pieChartData = [
    { name: 'Excellent', value: etudiantsAvecMoyenne.filter(e => e.moyenne >= 17).length, color: '#4c00b4' },
    { name: 'Bien', value: etudiantsAvecMoyenne.filter(e => e.moyenne >= 14 && e.moyenne < 17).length, color: '#7c3aed' },
    { name: 'Passable', value: etudiantsAvecMoyenne.filter(e => e.moyenne >= 10 && e.moyenne < 14).length, color: '#a78bfa' },
    { name: 'Faible', value: etudiantsAvecMoyenne.filter(e => e.moyenne < 10).length, color: '#c4b5fd' },
  ];

  const radarChartData = matieres.map((matiere, index) => ({
    matiere: matiere.libelle,
    moyenne: parseFloat((etudiants.reduce((sum, e) => sum + e.notes[index], 0) / etudiants.length).toFixed(2))
  }));

  const areaChartData = etudiants[0].notes.map((_, index) => ({
    test: `Test ${index + 1}`,
    ...etudiants.reduce((acc, e) => ({ ...acc, [e.prenom]: e.notes[index] }), {})
  }));

  const handleLogin = () => {
    if (loginData.matricule && loginData.prenom) {
      setIsLoggedIn(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white opacity-10"
              style={{
                width: Math.random() * 100 + 20 + 'px',
                height: Math.random() * 100 + 20 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `floatAnim ${Math.random() * 10 + 10}s ease-in-out infinite`,
                animationDelay: Math.random() * 5 + 's'
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full max-w-md">
          <div className="backdrop-blur-xl bg-white bg-opacity-10 rounded-3xl shadow-2xl border border-white border-opacity-20 p-8 transform hover:scale-105 transition-all duration-500">
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mb-4">
                <GraduationCap className="w-16 h-16 text-white" style={{ animation: 'pulse 2s infinite' }} />
              </div>
              <h1 className="text-4xl font-bold text-white mb-2">EduTrack Pro</h1>
              <p className="text-purple-200">Système de Gestion Académique</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-purple-200 mb-2 font-medium">
                  <User className="inline w-4 h-4 mr-2" />
                  Matricule
                </label>
                <input
                  type="text"
                  value={loginData.matricule}
                  onChange={(e) => setLoginData({ ...loginData, matricule: e.target.value })}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="w-full px-4 py-3 rounded-xl bg-white bg-opacity-10 border-2 border-purple-400 border-opacity-50 text-white placeholder-purple-300 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all backdrop-blur-sm"
                  placeholder="Entrez votre matricule"
                />
              </div>

              <div>
                <label className="block text-purple-200 mb-2 font-medium">
                  <Lock className="inline w-4 h-4 mr-2" />
                  Prénom
                </label>
                <input
                  type="text"
                  value={loginData.prenom}
                  onChange={(e) => setLoginData({ ...loginData, prenom: e.target.value })}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="w-full px-4 py-3 rounded-xl bg-white bg-opacity-10 border-2 border-purple-400 border-opacity-50 text-white placeholder-purple-300 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all backdrop-blur-sm"
                  placeholder="Entrez votre prénom"
                />
              </div>

              <button
                onClick={handleLogin}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <LogIn className="w-5 h-5" />
                <span>Se Connecter</span>
              </button>
            </div>

            <div className="mt-6 text-center text-purple-300 text-sm">
              <p>🎓 Connectez-vous pour accéder à votre tableau de bord</p>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes floatAnim {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-30px) rotate(180deg); }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-purple-900 to-indigo-900 text-white transition-all duration-500 shadow-2xl relative`}>
        <div className="p-4 flex items-center justify-between border-b border-purple-700 border-opacity-50">
          {sidebarOpen && <h2 className="text-2xl font-bold">EduTrack</h2>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-purple-800 rounded-lg transition-all">
            {sidebarOpen ? <X /> : <Menu />}
          </button>
        </div>

        <nav className="mt-8 space-y-2 px-2">
          {[
            { id: 'dashboard', icon: Home, label: 'Tableau de Bord' },
            { id: 'etudiants', icon: Users, label: 'Étudiants' },
            { id: 'matieres', icon: BookOpen, label: 'Matières' },
            { id: 'settings', icon: Settings, label: 'Paramètres' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-purple-800 hover:scale-105 hover:shadow-lg ${
                activeSection === item.id ? 'bg-purple-700 shadow-lg scale-105' : ''
              }`}
            >
              <item.icon className="w-5 h-5" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full py-2 bg-red-600 hover:bg-red-700 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
          >
            <LogIn className="w-4 h-4" />
            {sidebarOpen && <span>Déconnexion</span>}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              {activeSection === 'dashboard' && '📊 Tableau de Bord'}
              {activeSection === 'etudiants' && '👨‍🎓 Liste des Étudiants'}
              {activeSection === 'matieres' && '📚 Matières'}
              {activeSection === 'settings' && '⚙️ Paramètres'}
            </h1>
            <p className="text-gray-600">Bienvenue, {loginData.prenom} !</p>
          </div>

          {activeSection === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { icon: Users, label: 'Total Étudiants', value: etudiants.length, color: 'from-purple-600 to-purple-800' },
                  { icon: BookOpen, label: 'Matières', value: matieres.length, color: 'from-indigo-600 to-indigo-800' },
                  { icon: TrendingUp, label: 'Moyenne Générale', value: calculerMoyenne(etudiantsAvecMoyenne.map(e => e.moyenne)), color: 'from-purple-700 to-indigo-700' },
                  { icon: Award, label: 'Taux Réussite', value: `${((etudiantsAvecMoyenne.filter(e => e.moyenne >= 10).length / etudiants.length) * 100).toFixed(0)}%`, color: 'from-purple-800 to-indigo-900' },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border-2 border-purple-100 hover:border-purple-300"
                  >
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-4`}>
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-purple-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Award className="w-6 h-6 mr-2 text-purple-600" />
                  🏆 Top 5 Étudiants
                </h3>
                <div className="space-y-4">
                  {top5Etudiants.map((etudiant, index) => (
                    <div
                      key={etudiant.id}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl hover:from-purple-100 hover:to-indigo-100 transition-all duration-300 hover:scale-105 transform hover:shadow-lg border-2 border-purple-200"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-gradient-to-br ${
                          index === 0 ? 'from-yellow-400 to-yellow-600' :
                          index === 1 ? 'from-gray-300 to-gray-500' :
                          index === 2 ? 'from-orange-400 to-orange-600' :
                          'from-purple-400 to-purple-600'
                        }`}>
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">{etudiant.prenom} {etudiant.nom}</p>
                          <p className="text-sm text-gray-600">{etudiant.matricule}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full font-bold shadow-lg">
                          {etudiant.moyenne}/20
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-purple-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Moyennes des Étudiants</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={barChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="nom" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={100} />
                      <YAxis domain={[0, 20]} />
                      <Tooltip contentStyle={{ backgroundColor: '#4c00b4', color: 'white', borderRadius: '10px', border: 'none' }} />
                      <Bar dataKey="moyenne" fill="#4c00b4" radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-purple-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 Distribution des Résultats</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => percent !== undefined ? `${name}: ${(percent * 100).toFixed(0)}%` : `${name}: 0%`}

                        outerRadius={100}
                        dataKey="value"
                      >
                        {pieChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#4c00b4', color: 'white', borderRadius: '10px', border: 'none' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-purple-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 Performance par Matière</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={radarChartData}>
                      <PolarGrid stroke="#e5e7eb" />
                      <PolarAngleAxis dataKey="matiere" tick={{ fontSize: 12 }} />
                      <PolarRadiusAxis domain={[0, 20]} />
                      <Radar name="Moyenne" dataKey="moyenne" stroke="#4c00b4" fill="#7c3aed" fillOpacity={0.6} />
                      <Tooltip contentStyle={{ backgroundColor: '#4c00b4', color: 'white', borderRadius: '10px', border: 'none' }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-purple-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">📈 Évolution des Notes</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={areaChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="test" />
                      <YAxis domain={[0, 20]} />
                      <Tooltip contentStyle={{ backgroundColor: '#4c00b4', color: 'white', borderRadius: '10px', border: 'none' }} />
                      <Area type="monotone" dataKey="Jean" stroke="#4c00b4" fill="#7c3aed" fillOpacity={0.6} />
                      <Area type="monotone" dataKey="Aminata" stroke="#8b5cf6" fill="#a78bfa" fillOpacity={0.6} />
                      <Area type="monotone" dataKey="Kofi" stroke="#c4b5fd" fill="#ddd6fe" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'etudiants' && (
            <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-purple-100">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                      <th className="px-6 py-4 text-left rounded-tl-xl">Matricule</th>
                      <th className="px-6 py-4 text-left">Nom</th>
                      <th className="px-6 py-4 text-left">Prénom</th>
                      <th className="px-6 py-4 text-left">Notes</th>
                      <th className="px-6 py-4 text-left rounded-tr-xl">Moyenne</th>
                    </tr>
                  </thead>
                  <tbody>
                    {etudiantsAvecMoyenne.map((etudiant) => (
                      <tr
                        key={etudiant.id}
                        className="border-b border-purple-100 hover:bg-purple-50 transition-all duration-300 "
                      >
                        <td className="px-6 py-4 font-medium text-gray-800 mb-4">{etudiant.matricule}</td>
                        <td className="px-6 py-4 text-gray-800 mb-4">{etudiant.nom}</td>
                        <td className="px-6 py-4 text-gray-800 mb-4">{etudiant.prenom}</td>
                        <td className="px-6 py-4 text-gray-800 mb-4">
                          <div className="flex space-x-1">
                            {etudiant.notes.map((note, i) => (
                              <span key={i} className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm font-medium">
                                {note}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full font-bold text-white ${
                            etudiant.moyenne >= 17 ? 'bg-green-600' :
                            etudiant.moyenne >= 14 ? 'bg-blue-600' :
                            etudiant.moyenne >= 10 ? 'bg-yellow-600' : 'bg-red-600'
                          }`}>
                            {etudiant.moyenne}/20
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'matieres' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matieres.map((matiere) => (
                <div
                  key={matiere.id}
                  className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border-2 border-purple-100 hover:border-purple-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <BookOpen className="w-10 h-10 text-purple-600" />
                    <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full text-sm font-bold">
                      ID: {matiere.id}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{matiere.libelle}</h3>
                  <p className="text-gray-600">Matière académique</p>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'settings' && (
            <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-purple-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">⚙️ Paramètres de l'Application</h3>
              <div className="space-y-4">
                <div className="p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
                  <p className="font-medium text-gray-800">Utilisateur connecté</p>
                  <p className="text-gray-600">{loginData.prenom} - {loginData.matricule}</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
                  <p className="font-medium text-gray-800">Thème</p>
                  <p className="text-gray-600">Ultra-moderne violet (#4c00b4)</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
                  <p className="font-medium text-gray-800">Version</p>
                  <p className="text-gray-600">EduTrack Pro v2.0</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;