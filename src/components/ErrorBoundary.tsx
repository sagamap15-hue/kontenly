import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Terjadi gangguan saat memuat data.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught error:', error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="max-w-3xl mx-auto my-10 p-6 sm:p-8 rounded-3xl bg-[#FFE17B] border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] text-[#111111]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#111111] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-extrabold tracking-tight">
                Ada kendala saat menyinkronkan data
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#111111]/85 break-words">
                Silakan muat ulang atau coba masuk kembali dengan akun Google yang terverifikasi.
              </p>
              <button
                type="button"
                onClick={this.handleReset}
                className="nb-btn mt-4 inline-flex items-center gap-2 bg-[#111111] text-[#FFE17B] font-extrabold text-sm px-5 py-2.5 rounded-xl cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 stroke-[2.4]" aria-hidden="true" />
                <span>Coba Lagi</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
