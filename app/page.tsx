import AuthForm from './_components/AuthForm';

export default function AuthPage() {
  return (
    <div className="relative flex min-h-full flex-col items-center justify-center overflow-hidden px-4 py-8 sm:px-6">
      {/* Night sky base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#070b19] via-[#0f1832] to-[#140b2e]" />

      {/* Star-like orbs */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400/15 to-white/5 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-400/10 to-white/3 blur-3xl animate-float" style={{ animationDelay: '2.5s' }} />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet-300/8 to-white/3 blur-2xl" />
      {/* Star dots */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="relative z-10">
        <AuthForm />
      </div>
    </div>
  );
}
