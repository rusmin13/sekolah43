
import React from 'react';

interface FooterProps {
  onAdminClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer className="bg-gray-900 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-graduation-cap text-white text-sm"></i>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Sekolah<span className="text-indigo-500">Hebat</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Membangun masa depan cerah melalui inovasi pendidikan dan nilai-nilai luhur. Kami adalah rumah bagi para inovator masa depan.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition-all">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition-all">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Tautan Cepat</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Visi & Misi</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Program Akademik</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Pendaftaran Online</a></li>
              <li><button onClick={onAdminClick} className="hover:text-indigo-400 transition-colors text-left w-full">Admin Login</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Hubungi Kami</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-indigo-500 mt-1"></i>
                <span>Jl. Pendidikan No. 123, Menteng, Jakarta Pusat, 10310</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-phone text-indigo-500"></i>
                <span>(021) 1234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-envelope text-indigo-500"></i>
                <span>info@sekolahhebat.sch.id</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4">Dapatkan info terbaru seputar kegiatan sekolah.</p>
            <div className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Alamat email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
              />
              <button className="bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all">
                Berlangganan
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© 2024 Sekolah Hebat. Hak Cipta Dilindungi.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
