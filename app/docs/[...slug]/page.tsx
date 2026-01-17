import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getDocBySlug, getAllDocs } from '@/lib/docs/index';
import DocProse from '@/components/docs/DocProse';
import { useMDXComponents } from '@/components/docs/mdx';
import Tag from '@/components/docs/mdx/Tag';

export async function generateStaticParams() {
  const docs = getAllDocs();
  return docs.map((doc) => ({
    slug: doc.slug.split('/'),
  }));
}

export default async function DocPage({
  params,
}: {
  params: { slug: string[] };
}) {
  const slug = params.slug.join('/');
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const components = useMDXComponents({});

  return (
    <article className="prose">
      {doc.tags && doc.tags.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2 not-prose">
          {doc.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}
      <DocProse className="prose-sections-fade-in">
        <MDXRemote 
          source={doc.content} 
          components={components}
        />
      </DocProse>
    </article>
  );
}
