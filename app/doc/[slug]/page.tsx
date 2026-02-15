import { getDocumentBySlug, getAllDocuments } from '@/lib/documents';
import Sidebar from '@/components/Sidebar';
import DocumentList from '@/components/DocumentList';
import DocumentViewer from '@/components/DocumentViewer';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function DocumentPage({ params }: Props) {
  const { slug } = await params;
  const document = await getDocumentBySlug(slug);
  const documents = await getAllDocuments();
  
  if (!document) {
    notFound();
  }
  
  return (
    <div className="flex h-screen bg-[#0a0a0a] text-[#fafafa]">
      <Sidebar />
      <main className="flex-1 flex overflow-hidden">
        <DocumentList documents={documents} activeSlug={slug} />
        <DocumentViewer document={document} />
      </main>
    </div>
  );
}
