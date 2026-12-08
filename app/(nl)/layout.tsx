import RootShell from '@/components/RootShell';
import { buildMetadata } from '@/lib/metadata';

export { viewport } from '@/lib/metadata';
export const metadata = buildMetadata('nl');

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="nl">{children}</RootShell>;
}
