import { Component, ErrorInfo, ReactNode } from 'react';

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.href = '/';
  };

  private handleTryAgain = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 py-12 text-center">
          <h1 className="text-3xl font-semibold text-gray-900 sm:text-4xl">
            Terjadi kesalahan
          </h1>
          <p className="mt-4 max-w-lg text-base text-gray-600">
            Mohon maaf, terjadi sesuatu yang tidak terduga saat memuat halaman
            ini. Anda dapat mencoba lagi atau kembali ke beranda.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={this.handleTryAgain}
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              Coba lagi
            </button>
            <button
              type="button"
              onClick={this.handleReload}
              className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-500"
            >
              Kembali ke beranda
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
