export default function Home() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <img src="/logo/logo.png" alt="Logo" className="h-auto w-[320px]" />
        <img src="/logo/text.png" alt="Logo text" className="h-auto w-[460px]" />
        <p className="text-3xl font-bold uppercase tracking-wide">
          <span className="text-black">Coming </span>
          <span style={{ color: "#261FFF" }}>Soon ...</span>
        </p>
      </div>
    </main>
  );
}
