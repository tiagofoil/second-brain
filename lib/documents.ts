import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';

const brainDirectory = path.join(process.cwd(), '..', 'brain');

export interface Document {
  slug: string;
  title: string;
  date: string;
  type: string;
  excerpt?: string;
  content: string;
  tags?: string[];
}

export async function getAllDocuments(): Promise<Document[]> {
  try {
    await fs.mkdir(brainDirectory, { recursive: true });
    const files = await fs.readdir(brainDirectory);
    const mdFiles = files.filter(f => f.endsWith('.md'));
    
    const documents = await Promise.all(
      mdFiles.map(async filename => {
        const slug = filename.replace(/\.md$/, '');
        return getDocumentBySlug(slug);
      })
    );
    
    return documents
      .filter((d): d is Document => d !== null)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return [];
  }
}

export async function getDocumentBySlug(slug: string): Promise<Document | null> {
  try {
    const fullPath = path.join(brainDirectory, `${slug}.md`);
    const fileContents = await fs.readFile(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      title: data.title || slug,
      date: data.date || new Date().toISOString(),
      type: data.type || 'note',
      excerpt: data.excerpt,
      content,
      tags: data.tags,
    };
  } catch {
    return null;
  }
}
