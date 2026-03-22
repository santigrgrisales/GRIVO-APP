import { redirect } from 'next/navigation';

// La página raíz redirige al demo del restaurante.
// En producción, aquí iría la landing page de GRIVO.
export default function Home() {
  redirect('/la-braseria');
}
