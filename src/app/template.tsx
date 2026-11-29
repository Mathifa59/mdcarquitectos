'use client';

import { useEffect } from 'react';
import { useUI } from '@/components/UIProvider';

/** Se remonta en cada navegación: destapa la cortina y entra el contenido. */
export default function Template({ children }: { children: React.ReactNode }) {
  const { reveal } = useUI();
  useEffect(() => {
    // Destapa la cortina. No se anima el contenido completo: mover y desvanecer una página llena de
    // fotos grandes obligaba a repintarla entera y provocaba tirones al entrar a cada sección.
    reveal();
  }, [reveal]);
  return <div>{children}</div>;
}
