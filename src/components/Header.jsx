export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/60 bg-zinc-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-5 sm:py-7">
        <img
          src="/logo.png"
          alt="Eleva Tu Estilo"
          className="h-12 w-auto max-w-[min(260px,80vw)] object-contain sm:h-14"
          width={260}
          height={56}
          decoding="async"
        />
      </div>
    </header>
  );
}
