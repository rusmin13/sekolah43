
import React from 'react';

const News: React.FC = () => {
  const posts = [
    {
      title: 'Siswa Kami Menangkan Medali Emas Olimpiade Sains',
      date: '12 Okt 2024',
      category: 'Prestasi',
      img: 'https://picsum.photos/id/20/600/400'
    },
    {
      title: 'Workshop Robotics: Masa Depan di Tangan Kita',
      date: '08 Okt 2024',
      category: 'Event',
      img: 'https://picsum.photos/id/21/600/400'
    },
    {
      title: 'Kunjungan Industri ke Silicon Valley Indonesia',
      date: '05 Okt 2024',
      category: 'Kegiatan',
      img: 'https://picsum.photos/id/22/600/400'
    }
  ];

  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Berita & Acara</h2>
          <p className="text-gray-600">Tetap terhubung dengan perkembangan terbaru di lingkungan sekolah.</p>
        </div>
        <button className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
          Lihat Semua Berita <i className="fas fa-arrow-right text-sm"></i>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative h-64 overflow-hidden rounded-3xl mb-6 shadow-lg">
              <img 
                src={post.img} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  {post.category}
                </span>
              </div>
            </div>
            <div className="text-sm text-gray-400 mb-2 flex items-center gap-2">
              <i className="far fa-calendar-alt"></i> {post.date}
            </div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors leading-snug">
              {post.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
