import { getNavTree } from '@/lib/docs/index';
import DocLayout from '@/components/docs/DocLayout';

export default async function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navTree = getNavTree();

  return <DocLayout navTree={navTree}>{children}</DocLayout>;
}
