import Sidebar from '@/components/Sidebar';
import DocumentList from '@/components/DocumentList';
import { getAllDocuments } from '@/lib/documents';

export default async function Home() {
  const documents = await getAllDocuments();
  
  return (
    <div className="flex h-screen bg-[#0a0a0a] text-[#fafafa]">
      <Sidebar />
      <main className="flex-1 flex overflow-hidden">
        <DocumentList documents={documents} />
        <div className="flex-1 flex items-center justify-center text-[#737373]">
          <p>Select a document to view</p>
        </div>
      </main>
    </div>
  );
}
