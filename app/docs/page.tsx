import { redirect } from 'next/navigation';
import { getAllDocs } from '@/lib/docs/index';

export default function DocsIndex() {
  const docs = getAllDocs();
  const firstDoc = docs[0];
  
  if (firstDoc) {
    redirect(`/docs/${firstDoc.slug}`);
  }
  
  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-4">
        Documentation
      </h1>
      <p className="text-lg text-gray-600">
        Welcome to the documentation. Select a page from the sidebar to get started.
      </p>
    </div>
  );
}
