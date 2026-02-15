'use client';

import Link from 'next/link';
import { format } from 'date-fns';
import { FileText, Clock } from 'lucide-react';
import { Document } from '@/lib/documents';

interface Props {
  documents: Document[];
  activeSlug?: string;
}

export default function DocumentList({ documents, activeSlug }: Props) {
  // Group documents by type
  const journals = documents.filter(d => d.type === 'journal');
  const concepts = documents.filter(d => d.type === 'concept');
  const other = documents.filter(d => !['journal', 'concept'].includes(d.type));
  
  return (
    <div className="w-80 bg-[#171717] border-r border-[#262626] flex flex-col">
      <div className="p-4 border-b border-[#262626]">
        <h2 className="text-sm font-medium text-[#a3a3a3] uppercase tracking-wider">Documents</h2>
        <p className="text-xs text-[#737373] mt-1">{documents.length} total</p>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {/* Journals Section */}
        {journals.length > 0 && (
          <div className="py-2">
            <div className="px-4 py-1 text-xs font-medium text-[#737373] uppercase">Journal</div>
            {journals.map(doc => (
              <Link
                key={doc.slug}
                href={`/doc/${doc.slug}`}
                className={`flex items-center gap-3 px-4 py-2 mx-2 rounded-lg transition-colors ${
                  activeSlug === doc.slug 
                    ? 'bg-blue-500/20 text-blue-300' 
                    : 'hover:bg-[#262626] text-[#d4d4d4]'
                }`}
              >
                <Clock className="w-4 h-4 opacity-60" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{doc.title}</p>
                  <p className="text-xs opacity-50">{format(new Date(doc.date), 'MMM d, yyyy')}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
        
        {/* Concepts Section */}
        {concepts.length > 0 && (
          <div className="py-2">
            <div className="px-4 py-1 text-xs font-medium text-surface-500 uppercase">Concepts</div>
            {concepts.map(doc => (
              <Link
                key={doc.slug}
                href={`/doc/${doc.slug}`}
                className={`flex items-center gap-3 px-4 py-2 mx-2 rounded-lg transition-colors ${
                  activeSlug === doc.slug 
                    ? 'bg-blue-500/20 text-blue-300' 
                    : 'hover:bg-surface-800 text-surface-300'
                }`}
              >
                <FileText className="w-4 h-4 opacity-60" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{doc.title}</p>
                  <p className="text-xs opacity-50">{format(new Date(doc.date), 'MMM d, yyyy')}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
        
        {/* Other Section */}
        {other.length > 0 && (
          <div className="py-2">
            <div className="px-4 py-1 text-xs font-medium text-surface-500 uppercase">Other</div>
            {other.map(doc => (
              <Link
                key={doc.slug}
                href={`/doc/${doc.slug}`}
                className={`flex items-center gap-3 px-4 py-2 mx-2 rounded-lg transition-colors ${
                  activeSlug === doc.slug 
                    ? 'bg-blue-500/20 text-blue-300' 
                    : 'hover:bg-surface-800 text-surface-300'
                }`}
              >
                <FileText className="w-4 h-4 opacity-60" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{doc.title}</p>
                  <p className="text-xs opacity-50">{format(new Date(doc.date), 'MMM d, yyyy')}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
