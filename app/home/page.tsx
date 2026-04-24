"use client";
import React, { useState } from 'react';
import Link from 'next/link';
const HomePenyewa = () => {
  // State untuk input sumbangan sukarela
  const [sumbangan, setSumbangan] = useState('');

  // Data tagihan statis (nantinya bisa diambil dari API/Database)
  const tagihanBulanIni = {
    sewaKamar: 1500000,
    listrik: 150000,
    air: 50000,
    keamananKebersihan: 50000,
  };

  // Menghitung total tagihan
  const totalTagihan = 
    tagihanBulanIni.sewaKamar + 
    tagihanBulanIni.listrik + 
    tagihanBulanIni.air + 
    tagihanBulanIni.keamananKebersihan + 
    (Number(sumbangan) || 0);

  // Format mata uang Rupiah
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(angka);
  };

  return (
    <div className="min-h-screen bg-[#FFF8EC] font-sans text-gray-800">
      
      {/* HEADER & NAVIGATION */}
      <nav className="bg-[#546B41] text-[#FFF8EC] py-4 px-8 flex justify-between items-center shadow-md">
        <div className="text-2xl font-bold tracking-wider">KOS SEJAHTERA</div>
        <ul className="flex space-x-6 font-medium">
          <Link href="/home" className="hover:text-[#DCCCAC] cursor-pointer transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-[#DCCCAC] cursor-pointer transition-colors">
            About
          </Link>
          <Link href="/service" className="hover:text-[#DCCCAC] cursor-pointer transition-colors">
            Service
          </Link>
          <Link href="/contact" className="hover:text-[#DCCCAC] cursor-pointer transition-colors">
            Contact
          </Link>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <header className="bg-[#99AD7A] text-[#FFF8EC] py-16 px-8 text-center">
        <h1 className="text-4xl font-extrabold mb-4 text-[#546B41]">
          Bayar Tagihan Kos Praktis & Transparan
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-[#546B41] font-medium">
          Listrik, Air, Kebersihan, Keamanan, dan Sumbangan Sukarela dalam satu platform. Pantau dan bayar tagihan Anda tanpa repot.
        </p>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-5xl mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* RINGKASAN TAGIHAN BULAN INI (Takes up 2 columns on medium screens) */}
        <section className="md:col-span-2 bg-white rounded-xl shadow-lg border border-[#DCCCAC] overflow-hidden">
          <div className="bg-[#546B41] text-[#FFF8EC] py-4 px-6">
            <h2 className="text-xl font-bold">Ringkasan Tagihan Bulan Ini</h2>
            <p className="text-sm text-[#DCCCAC]">Jatuh tempo: 10 Mei 2026</p>
          </div>
          
          <div className="p-6 space-y-4">
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Sewa Kamar</span>
              <span className="font-semibold">{formatRupiah(tagihanBulanIni.sewaKamar)}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Listrik</span>
              <span className="font-semibold">{formatRupiah(tagihanBulanIni.listrik)}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Air</span>
              <span className="font-semibold">{formatRupiah(tagihanBulanIni.air)}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Keamanan & Kebersihan</span>
              <span className="font-semibold">{formatRupiah(tagihanBulanIni.keamananKebersihan)}</span>
            </div>
            
            {/* Input Sumbangan Sukarela */}
            <div className="flex justify-between items-center bg-[#FFF8EC] p-3 rounded-lg border border-[#DCCCAC]">
              <span className="text-gray-700 font-medium">Sumbangan Sukarela (Opsional)</span>
              <div className="flex items-center">
                <span className="mr-2 font-semibold text-[#546B41]">Rp</span>
                <input 
                  type="number" 
                  className="w-32 p-2 border border-[#99AD7A] rounded focus:outline-none focus:ring-2 focus:ring-[#546B41]"
                  placeholder="0"
                  value={sumbangan}
                  onChange={(e) => setSumbangan(e.target.value)}
                />
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center pt-4 text-xl font-bold text-[#546B41]">
              <span>Total Tagihan</span>
              <span>{formatRupiah(totalTagihan)}</span>
            </div>

            <button className="w-full mt-6 bg-[#546B41] hover:bg-[#99AD7A] text-[#FFF8EC] font-bold py-3 px-4 rounded-lg transition-colors shadow-md text-lg">
              Bayar Sekarang
            </button>
          </div>
        </section>

        {/* SIDEBAR: RIWAYAT TAGIHAN */}
        <aside className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg border border-[#DCCCAC] p-6">
            <h3 className="text-lg font-bold text-[#546B41] mb-4 border-b border-[#DCCCAC] pb-2">Daftar Tagihan Terbaru</h3>
            <ul className="space-y-3">
              <li className="flex justify-between items-center text-sm">
                <div>
                  <p className="font-semibold text-gray-700">April 2026</p>
                  <p className="text-green-600 text-xs font-medium">Lunas</p>
                </div>
                <span className="text-gray-600">Rp 1.750.000</span>
              </li>
              <li className="flex justify-between items-center text-sm">
                <div>
                  <p className="font-semibold text-gray-700">Maret 2026</p>
                  <p className="text-green-600 text-xs font-medium">Lunas</p>
                </div>
                <span className="text-gray-600">Rp 1.750.000</span>
              </li>
            </ul>
            <button className="text-sm mt-4 text-[#99AD7A] hover:text-[#546B41] font-semibold w-full text-center">
              Lihat Semua Riwayat &rarr;
            </button>
          </div>
        </aside>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#546B41] text-[#FFF8EC] py-10 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-bold text-lg mb-3 text-[#DCCCAC]">KOS SEJAHTERA</h4>
            <p className="opacity-90">Hunian nyaman, aman, dan transparan untuk kenyamanan Anda beraktivitas setiap hari.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-[#DCCCAC]">Kontak & Alamat</h4>
            <p className="opacity-90 mb-1">Jl. Pendidikan No. 44, Jakarta</p>
            <p className="opacity-90 mb-1">WA/Telp: 0812-3456-7890</p>
            <p className="opacity-90">Email: admin@kossejahtera.com</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-[#DCCCAC]">Jam Operasional Admin</h4>
            <p className="opacity-90 mb-1">Senin - Jumat: 08:00 - 17:00</p>
            <p className="opacity-90 mb-1">Sabtu: 09:00 - 14:00</p>
            <p className="opacity-90">Minggu: Libur</p>
          </div>
        </div>
        <div className="text-center mt-10 opacity-70 text-xs border-t border-[#99AD7A] pt-4">
          &copy; 2026 Kos Sejahtera. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default HomePenyewa;