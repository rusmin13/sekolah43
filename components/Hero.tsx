
import React from 'react';

interface HeroProps {
  data: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
  };
}

const Hero: React.FC<HeroProps> = ({ data }) => {
  return (
    <div className="relative h-screen min-h-[700px] flex items-center pt-20 overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1920&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 to-black/40"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl text-white">
          <span className="inline-block py-1 px-4 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 font-medium mb-6 backdrop-blur-sm">
            {data.badge}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            {data.title} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              {data.subtitle}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl">
            {data.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-xl flex items-center justify-center gap-2">
              Mulai Belajar <i className="fas fa-arrow-right text-sm"></i>
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
              <i className="fas fa-play-circle"></i> Tonton Video
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
