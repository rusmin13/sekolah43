
import React, { useState } from 'react';
import { SiteData } from '../types';

interface EditorDashboardProps {
  data: SiteData;
  onUpdate: (newData: SiteData) => void;
  onLogout: () => void;
}

const EditorDashboard: React.FC<EditorDashboardProps> = ({ data, onUpdate, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'hero' | 'stats' | 'features'>('hero');
  const [localData, setLocalData] = useState<SiteData>(data);
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    onUpdate(localData);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const updateHero = (field: string, value: string) => {
    setLocalData({
      ...localData,
      hero: { ...localData.hero, [field]: value }
    });
  };

  const updateStat = (index: number, value: string) => {
    const newStats = [...localData.stats];
    newStats[index].value = value;
    setLocalData({ ...localData, stats: newStats });
  };

  const updateFeature = (index: number, field: string, value: string) => {
    const newFeatures = [...localData.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    setLocalData({ ...localData, features: newFeatures });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-indigo-900 text-white p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-edit text-sm"></i>
          </div>
          <span className="text-xl font-bold">HebatEditor</span>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setActiveTab('hero')}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${activeTab === 'hero' ? 'bg-indigo-600 shadow-lg' : 'hover:bg-white/10'}`}
          >
            <i className="fas fa-desktop"></i> Hero Section
          </button>
          <button 
            onClick={() => setActiveTab('stats')}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${activeTab === 'stats' ? 'bg-indigo-600 shadow-lg' : 'hover:bg-white/10'}`}
          >
            <i className="fas fa-chart-line"></i> Statistics
          </button>
          <button 
            onClick={() => setActiveTab('features')}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${activeTab === 'features' ? 'bg-indigo-600 shadow-lg' : 'hover:bg-white/10'}`}
          >
            <i className="fas fa-list-ul"></i> Features
          </button>
        </nav>

        <div className="pt-6 border-t border-white/10">
          <button 
            onClick={onLogout}
            className="w-full text-left px-4 py-3 text-indigo-300 hover:text-white transition-all flex items-center gap-3"
          >
            <i className="fas fa-sign-out-alt"></i> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 capitalize">Edit {activeTab}</h1>
              <p className="text-gray-500 mt-1">Sesuaikan konten website Anda secara real-time.</p>
            </div>
            <div className="flex items-center gap-4">
              {showSaved && <span className="text-green-600 font-bold animate-pulse">Perubahan Tersimpan!</span>}
              <button 
                onClick={handleSave}
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-xl hover:shadow-indigo-200"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Badge Teks</label>
                  <input 
                    type="text" 
                    value={localData.hero.badge} 
                    onChange={(e) => updateHero('badge', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Headline (Baris 1)</label>
                    <input 
                      type="text" 
                      value={localData.hero.title} 
                      onChange={(e) => updateHero('title', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Headline (Gradient)</label>
                    <input 
                      type="text" 
                      value={localData.hero.subtitle} 
                      onChange={(e) => updateHero('subtitle', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Hero</label>
                  <textarea 
                    rows={4}
                    value={localData.hero.description} 
                    onChange={(e) => updateHero('description', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {activeTab === 'stats' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {localData.stats.map((stat, idx) => (
                  <div key={idx} className="p-4 border border-gray-100 rounded-2xl bg-gray-50">
                    <label className="block text-sm font-bold text-gray-700 mb-2">{stat.label}</label>
                    <input 
                      type="text" 
                      value={stat.value} 
                      onChange={(e) => updateStat(idx, e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'features' && (
              <div className="space-y-10">
                {localData.features.map((feature, idx) => (
                  <div key={idx} className="p-6 border border-gray-100 rounded-2xl bg-gray-50">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                        <i className={`fas ${feature.icon}`}></i>
                      </div>
                      <h4 className="font-bold text-gray-900">Feature #{idx + 1}</h4>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <input 
                        type="text" 
                        value={feature.title} 
                        onChange={(e) => updateFeature(idx, 'title', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 font-bold"
                        placeholder="Judul Fitur"
                      />
                      <textarea 
                        rows={2}
                        value={feature.desc} 
                        onChange={(e) => updateFeature(idx, 'desc', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
                        placeholder="Deskripsi Fitur"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditorDashboard;
