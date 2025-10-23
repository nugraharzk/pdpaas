import { Link } from 'react-router-dom';

import Footer from '@/components/elements/Footer';
import Header from '@/components/elements/Header';

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
          404 error
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 max-w-xl text-base text-gray-600">
          Maaf, kami tidak dapat menemukan halaman yang Anda cari. Periksa URL
          atau kembali ke beranda untuk melanjutkan penelusuran.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            Kembali ke beranda
          </Link>
          <Link
            to="/about"
            className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-500"
          >
            Pelajari lebih lanjut
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
