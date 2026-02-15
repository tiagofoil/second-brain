import { remark } from 'remark';
import html from 'remark-html';
import { Document } from '@/lib/documents';
import { format } from 'date-fns';

interface Props {
  document: Document;
}

export default async function DocumentViewer({ document }: Props) {
  const processedContent = await remark()
    .use(html)
    .process(document.content);
  const contentHtml = processedContent.toString();
  
  return (
    <article className="flex-1 overflow-y-auto bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-8 py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 text-sm text-[#737373] mb-4 flex-wrap">
            <span className="uppercase tracking-wider text-[#a3a3a3]">{document.type}</span>
            <span>•</span>
            <time>{format(new Date(document.date), 'MMMM d, yyyy')}</time>
            {document.tags?.map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-[#262626] rounded text-xs text-[#a3a3a3]">
                {tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-4xl font-bold text-[#fafafa] mb-4">{document.title}</h1>
          
          {document.excerpt && (
            <p className="text-lg text-[#a3a3a3] leading-relaxed">{document.excerpt}</p>
          )}
        </header>
        
        <div 
          className="prose prose-invert prose-lg max-w-none prose-headings:text-[#fafafa] prose-p:text-[#d4d4d4] prose-a:text-blue-400 prose-strong:text-[#fafafa] prose-code:text-[#fafafa] prose-pre:bg-[#171717]"
          dangerouslySetInnerHTML={{ __html: contentHtml }} 
        />
      </div>
    </article>
  );
}
