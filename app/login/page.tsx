
import Image from 'next/image';
import { LoginForm } from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-10">

      {/* Full-screen church background */}
      <div className="absolute inset-0">
        <Image
          src="/church.webp"
          alt="Sacrament meeting chapel"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[1] bg-slate-950/35" />

      {/* Glass login section */}
      <div className="relative z-10 w-full max-w-md">

        <div className="backdrop-blur-xl bg-white/15 border border-white/40 shadow-2xl shadow-black/30 rounded-3xl p-7 sm:p-10">

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white tracking-tight drop-shadow-lg">
              Ward Planner
            </h1>

            <p className="text-white/95 text-sm mt-2">
              Sign in to manage sacrament meetings
            </p>
          </div>

          <LoginForm />

          {/* Footer */}
          <div className="mt-8 pt-5 border-t border-white/30 text-center">
            <p className="text-xs text-white">
              Secure access to your Ward Planner account
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}
