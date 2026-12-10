'use client';

import { useEffect, useState } from 'react';
import { SCENES, type PlatformId } from '@/components/demo/scenes';

declare global {
  interface Window {
    __setFrame?: (p: PlatformId, t: number) => void;
  }
}

export function RenderStage() {
  const [frame, setFrame] = useState<{ p: PlatformId; t: number }>({ p: 'chatgpt', t: 0 });
  useEffect(() => {
    window.__setFrame = (p, t) => setFrame({ p, t });
  }, []);
  const Scene = SCENES[frame.p];
  return (
    <div className="fixed inset-0 z-[100] bg-white flex items-start justify-start">
      <style>{'header, footer, nextjs-portal { display: none !important; }'}</style>
      <div id="stage" data-p={frame.p} data-t={frame.t}>
        <Scene t={frame.t} />
      </div>
    </div>
  );
}
