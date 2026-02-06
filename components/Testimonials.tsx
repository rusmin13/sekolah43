
import React from 'react';

const Testimonials: React.FC = () => {
  const feedbacks = [
    {
      name: 'Sarah Anderson',
      role: 'Orang Tua Murid',
      text: 'Sekolah Hebat memberikan perhatian yang sangat personal kepada setiap anak. Perkembangan anak saya dalam literasi digital meningkat sangat pesat dalam satu tahun terakhir.',
      avatar: 'https://picsum.photos/id/64/100/100'
    },
    {
      name: 'Budi Santoso',
      role: 'Alumni 2022',
      text: 'Persiapan masuk universitas di sini luar biasa. Berkat bimbingan guru-guru, saya berhasil masuk ke fakultas kedokteran impian saya melalui jalur beasiswa.',
      avatar: 'https://picsum.photos/id/65/100/100'
    }
  ];

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">Apa Kata Mereka?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          {feedbacks.map((item, idx) => (
            <div key={idx} className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/10">
              <div className="absolute -top-6 -left-2 text-indigo-400 opacity-30 text-8xl leading-none">
                <i className="fas fa-quote-left"></i>
              </div>
              <p className="text-lg text-gray-200 mb-8 italic relative z-10">"{item.text}"</p>
              <div className="flex items-center gap-4">
                <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full border-2 border-indigo-400" />
                <div>
                  <div className="font-bold text-white">{item.name}</div>
                  <div className="text-sm text-indigo-300">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
