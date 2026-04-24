import React from "react";
import Link from "next/link";
const AboutKos = () => {
  return (
    <div className="min-h-screen bg-[#FFF8EC] font-sans text-gray-800">
      {/* HEADER & NAVIGATION */}
      <nav className="bg-[#546B41] text-[#FFF8EC] py-4 px-8 flex justify-between items-center shadow-md">
        <div className="text-2xl font-bold tracking-wider">KOS SEJAHTERA</div>
        <ul className="flex space-x-6 font-medium">
          <Link
            href="/home"
            className="hover:text-[#DCCCAC] cursor-pointer transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-[#DCCCAC] cursor-pointer font-bold border-b-2 border-[#DCCCAC]"
          >
            About
          </Link>
          <Link
            href="/service"
            className="hover:text-[#DCCCAC] cursor-pointer transition-colors"
          >
            Service
          </Link>
          <Link
            href="/contact"
            className="hover:text-[#DCCCAC] cursor-pointer transition-colors"
          >
            Contact
          </Link>
        </ul>
      </nav>

      {/* HERO SECTION ABOUT */}
      <header className="bg-[#99AD7A] py-16 px-8 text-center border-b-[8px] border-[#DCCCAC]">
        <h1 className="text-4xl font-extrabold mb-4 text-[#546B41]">
          Tentang Kos Sejahtera
        </h1>
        <p className="text-lg max-w-3xl mx-auto text-[#546B41] font-medium">
          Lebih dari sekadar tempat tinggal. Kami menghadirkan pengelolaan
          hunian yang transparan, aman, dan nyaman untuk mendukung aktivitas
          Anda.
        </p>
      </header>

      <main className="max-w-6xl mx-auto py-12 px-6 space-y-16">
        {/* SECTION 1: DESKRIPSI KOS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#DCCCAC]">
            <h2 className="text-3xl font-bold text-[#546B41] mb-6 border-b-2 border-[#99AD7A] pb-2">
              Informasi Hunian
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-[#99AD7A] font-bold text-xl mr-3">
                  📍
                </span>
                <div>
                  <strong className="block text-[#546B41]">
                    Lokasi Strategis
                  </strong>
                  <span className="text-gray-600">
                    Jl. Pendidikan No. 44, Jakarta (Dekat area kampus dan
                    perkantoran)
                  </span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#99AD7A] font-bold text-xl mr-3">
                  🚪
                </span>
                <div>
                  <strong className="block text-[#546B41]">Kapasitas</strong>
                  <span className="text-gray-600">
                    Total 20 kamar eksklusif dengan sirkulasi udara optimal.
                  </span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#99AD7A] font-bold text-xl mr-3">
                  🛋️
                </span>
                <div>
                  <strong className="block text-[#546B41]">
                    Fasilitas Umum
                  </strong>
                  <span className="text-gray-600">
                    Wi-Fi kecepatan tinggi, Dapur bersama, Parkir motor luas,
                    CCTV 24 Jam, dan Area komunal.
                  </span>
                </div>
              </li>
            </ul>
          </div>
          <div className="space-y-6">
            <div className="bg-[#546B41] text-[#FFF8EC] p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold mb-2 text-[#DCCCAC]">
                Visi Pengelolaan
              </h3>
              <p className="opacity-90">
                Menciptakan ekosistem hunian yang harmonis melalui sistem
                keuangan yang jujur, terbuka, dan dapat diakses kapan saja oleh
                seluruh penghuni.
              </p>
            </div>
            <div className="bg-[#99AD7A] text-[#546B41] p-6 rounded-2xl shadow-md border border-[#546B41]">
              <h3 className="text-xl font-bold mb-2">Misi Pengelolaan</h3>
              <ul className="list-disc list-inside space-y-1 font-medium">
                <li>Transparansi penuh tagihan listrik & air bulanan.</li>
                <li>Alokasi dana kebersihan & keamanan yang jelas.</li>
                <li>Mewadahi sumbangan sukarela untuk kegiatan sosial kos.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: CARA KERJA SISTEM */}
        <section className="bg-white rounded-2xl shadow-lg border border-[#DCCCAC] p-10">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#546B41]">
              Cara Kerja Sistem Pembayaran
            </h2>
            <p className="text-gray-600 mt-2">
              Mudah, cepat, dan tercatat secara otomatis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-[#FFF8EC] rounded-xl border border-[#99AD7A]">
              <div className="w-16 h-16 bg-[#546B41] text-[#FFF8EC] rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-md">
                1
              </div>
              <h4 className="font-bold text-[#546B41] text-lg mb-2">
                Penghitungan Transparan
              </h4>
              <p className="text-sm text-gray-600">
                Tagihan dihitung secara otomatis berdasarkan sewa tetap dan
                pembagian variabel (listrik/air meteran) tanpa biaya
                tersembunyi.
              </p>
            </div>
            <div className="text-center p-6 bg-[#FFF8EC] rounded-xl border border-[#99AD7A]">
              <div className="w-16 h-16 bg-[#546B41] text-[#FFF8EC] rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-md">
                2
              </div>
              <h4 className="font-bold text-[#546B41] text-lg mb-2">
                Pilih Metode Pembayaran
              </h4>
              <p className="text-sm text-gray-600">
                Dukung berbagai metode pembayaran digital: Virtual Account (BCA,
                Mandiri, BNI), scan QRIS, atau konfirmasi transfer manual.
              </p>
            </div>
            <div className="text-center p-6 bg-[#FFF8EC] rounded-xl border border-[#99AD7A]">
              <div className="w-16 h-16 bg-[#546B41] text-[#FFF8EC] rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-md">
                3
              </div>
              <h4 className="font-bold text-[#546B41] text-lg mb-2">
                Laporan Riwayat Real-time
              </h4>
              <p className="text-sm text-gray-600">
                Setiap pembayaran langsung tercatat. Anda dapat melihat dan
                mengunduh riwayat pembayaran kapan pun dari dashboard Anda.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: TIM PENGELOLA & TESTIMONI */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Tim Pengelola */}
          <div>
            <h2 className="text-2xl font-bold text-[#546B41] mb-6">
              Tim Pengelola Kos
            </h2>
            <div className="bg-[#546B41] text-[#FFF8EC] p-6 rounded-xl shadow-md flex items-center space-x-6">
              <div className="w-20 h-20 bg-[#DCCCAC] rounded-full flex items-center justify-center text-3xl font-bold text-[#546B41]">
                A
              </div>
              <div>
                <h4 className="text-xl font-bold text-[#DCCCAC]">
                  Bapak Anton
                </h4>
                <p className="text-sm opacity-90 mb-2">
                  Pemilik & Pengelola Utama
                </p>
                <div className="text-sm bg-[#FFF8EC] text-[#546B41] px-3 py-1 rounded inline-block font-semibold">
                  WA: 0812-3456-7890
                </div>
              </div>
            </div>
          </div>

          {/* Testimoni */}
          <div>
            <h2 className="text-2xl font-bold text-[#546B41] mb-6">
              Kata Mereka
            </h2>
            <div className="bg-white border-l-4 border-[#99AD7A] p-6 rounded-r-xl shadow-md">
              <p className="italic text-gray-600 mb-4">
                Main flow-nya sudah bagus dan sesuai tujuan, memudahkan pembayaran biaya kos, menghindari miskomunikasi. Proses transparan, praktis, nyaman.
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-[#99AD7A] rounded-full flex items-center justify-center text-white font-bold mr-3">
                  A
                </div>
                <div>
                  <h5 className="font-bold text-[#546B41] text-sm">
                    Azriel
                  </h5>
                  <p className="text-xs text-gray-500">Penyewa</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#546B41] text-[#FFF8EC] py-10 px-8 mt-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-bold text-lg mb-3 text-[#DCCCAC]">
              KOS SEJAHTERA
            </h4>
            <p className="opacity-90">
              Hunian nyaman, aman, dan transparan untuk kenyamanan Anda
              beraktivitas setiap hari.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-[#DCCCAC]">
              Kontak & Alamat
            </h4>
            <p className="opacity-90 mb-1">Jl. Pendidikan No. 44, Jakarta</p>
            <p className="opacity-90 mb-1">WA/Telp: 0812-3456-7890</p>
            <p className="opacity-90">Email: admin@kossejahtera.com</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-[#DCCCAC]">
              Jam Operasional Admin
            </h4>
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

export default AboutKos;
