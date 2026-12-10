import type { Metadata } from 'next';
import { RenderStage } from './stage';

// Frame-by-frame render target used to export the demo videos. Not linked from the site.
export const metadata: Metadata = { title: 'Demo render', robots: { index: false, follow: false } };

export default function DemoRenderPage() {
  return <RenderStage />;
}
