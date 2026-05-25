import SocialButtons from './SocialButtons';

/** Barra flotante de redes — solo móvil, sobre el FAB del carrito */
export default function MobileSocialBar() {
  return (
    <div
      className="fixed bottom-20 left-0 right-0 z-20 flex justify-center px-4 md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <SocialButtons variant="floating" />
    </div>
  );
}
