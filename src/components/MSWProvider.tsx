'use client';

import { useEffect, useState, useRef } from 'react';

export function MSWProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const isStarted = useRef(false);

  useEffect(() => {
    async function enableMocking() {
      if (isStarted.current) return;
      isStarted.current = true;

      const { worker } = await import('@/mocks/browser');

      await worker.start({
        onUnhandledRequest: 'bypass',
      });

      setReady(true);
    }

    enableMocking();
  }, []);

  if (!ready) {
    return null;
  }

  return <>{children}</>;
}