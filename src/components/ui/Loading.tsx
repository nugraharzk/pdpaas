'use client';

// React import not required with the new JSX transform

const Loading = ({ message = 'Memuat...' }: { message?: string }) => {
  return (
    <div className="min-h-[40vh] flex items-center justify-center bg-transparent p-6">
      <div className="flex items-center gap-6">
  <div className="w-16 h-16 rounded-full bg-linear-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg animate-pulse">
          <svg className="w-10 h-10 text-white animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 18v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4.93 4.93l2.83 2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16.24 16.24l2.83 2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M18 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4.93 19.07l2.83-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div>
          <div className="text-lg font-semibold text-gray-800">{message}</div>
          <div className="mt-2 w-64 h-3 rounded-full bg-gray-200 overflow-hidden">
            <div className="h-full bg-linear-to-r from-blue-400 to-indigo-500 animate-loading" style={{ width: '60%' }} />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }
        .animate-loading { animation: loading 1.6s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export default Loading;
