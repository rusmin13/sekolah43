
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import News from './components/News';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import EditorDashboard from './components/EditorDashboard';
import Login from './components/Login';
import { SiteData } from './types';

const INITIAL_DATA: SiteData = {
  hero: {
    badge: "#1 Sekolah Berbasis Teknologi di Jakarta",
    title: "Membangun Masa Depan",
    subtitle: "Tanpa Batas.",
    description: "Di Sekolah Hebat, kami menggabungkan standar pendidikan internasional dengan kearifan lokal untuk mencetak generasi yang cerdas, inovatif, dan berakhlak mulia."
  },
  stats: [
    { label: 'Siswa Aktif', value: '1,200+', icon: 'fa-users', color: 'bg-blue-100 text-blue-600' },
    { label: 'Guru Berlisensi', value: '85+', icon: 'fa-user-tie', color: 'bg-green-100 text-green-600' },
    { label: 'Penghargaan', value: '150+', icon: 'fa-trophy', color: 'bg-amber-100 text-amber-600' },
    { label: 'Alumni Sukses', value: '5,000+', icon: 'fa-user-graduate', color: 'bg-indigo-100 text-indigo-600' },
  ],
  features: [
    { title: 'Kurikulum Global', desc: 'Menerapkan kurikulum Cambridge yang dipadukan dengan standar pendidikan nasional terbaru.', icon: 'fa-globe', color: 'indigo' },
    { title: 'Lab Teknologi', desc: 'Fasilitas komputer high-end, robotika, dan AI development center untuk kreativitas siswa.', icon: 'fa-microchip', color: 'cyan' },
    { title: 'Ekstrakurikuler', desc: 'Lebih dari 30 pilihan klub mulai dari seni, olahraga hingga sains luar angkasa.', icon: 'fa-basketball-ball', color: 'rose' },
    { title: 'Pendidikan Karakter', desc: 'Program khusus untuk membangun integritas, empati, dan kepemimpinan di setiap level.', icon: 'fa-heart', color: 'amber' },
    { title: 'Modern Library', desc: 'Perpustakaan digital dengan akses ke ribuan jurnal internasional dan ebook terbaru.', icon: 'fa-book-open', color: 'emerald' },
    { title: 'Smart Campus', desc: 'Keamanan 24 jam dengan sistem smart-card dan monitoring real-time untuk orang tua.', icon: 'fa-shield-alt', color: 'blue' }
  ]
};

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [siteData, setSiteData] = useState<SiteData>(INITIAL_DATA);
  const [view, setView] = useState<'public' | 'login' | 'editor'>('public');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('sekolah_hebat_data');
    if (savedData) {
      try {
        setSiteData(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to load saved data", e);
      }
    }

    const handlePath = () => {
      const path = window.location.pathname;
      if (path === '/editor') {
        setView('login');
      } else {
        setView('public');
      }
    };

    handlePath();
    window.addEventListener('popstate', handlePath);
    return () => window.removeEventListener('popstate', handlePath);
  }, []);

  const handleUpdateData = (newData: SiteData) => {
    setSiteData(newData);
    localStorage.setItem('sekolah_hebat_data', JSON.stringify(newData));
  };

  const navigateTo = (newView: 'public' | 'login' | 'editor') => {
    if (newView === 'login') {
      window.history.pushState({}, '', '/editor');
      setView('login');
    } else if (newView === 'public') {
      window.history.pushState({}, '', '/');
      setView('public');
    } else {
      setView(newView);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (view === 'login') {
    return (
      <Login 
        onLoginSuccess={() => setView('editor')} 
        onCancel={() => navigateTo('public')} 
      />
    );
  }

  if (view === 'editor') {
    return (
      <EditorDashboard 
        data={siteData} 
        onUpdate={handleUpdateData} 
        onLogout={() => navigateTo('public')} 
      />
    );
  }

  return (
    <div className="relative min-h-screen">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <section id="beranda">
          <Hero data={siteData.hero} />
        </section>

        <section id="stats" className="py-12 bg-white">
          <Stats data={siteData.stats} />
        </section>

        <section id="akademik" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Program Unggulan Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Kami mengintegrasikan teknologi modern dengan pendidikan berkarakter untuk menciptakan pemimpin masa depan.</p>
          </div>
          <Features data={siteData.features} />
        </section>

        <section id="berita" className="py-20 bg-white">
          <News />
        </section>

        <section id="testimoni" className="py-20 bg-indigo-900 text-white">
          <Testimonials />
        </section>
      </main>

      <Footer onAdminClick={() => navigateTo('login')} />
      <AIAssistant />
    </div>
  );
};

export default App;
