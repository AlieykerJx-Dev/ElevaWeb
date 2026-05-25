import SocialButtons from './SocialButtons';

export default function Footer() {
  return (
    <footer className="hidden border-t border-zinc-800/80 bg-zinc-950 md:block">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-8">
        <SocialButtons variant="footer" />
        <p className="text-xs text-zinc-600">© Eleva Tu Estilo</p>
      </div>
    </footer>
  );
}
