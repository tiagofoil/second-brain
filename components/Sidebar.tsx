'use client';

import { Brain, Search, Settings, Calendar, Tag } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-16 bg-[#171717] border-r border-[#262626] flex flex-col items-center py-4 gap-4">
      <Link href="/" className="p-2 rounded-lg hover:bg-[#262626] transition-colors">
        <Brain className="w-6 h-6 text-blue-400" />
      </Link>
      
      <div className="w-8 h-px bg-[#262626]" />
      
      <button className="p-2 rounded-lg hover:bg-[#262626] transition-colors text-[#a3a3a3] hover:text-[#fafafa]">
        <Search className="w-5 h-5" />
      </button>
      
      <button className="p-2 rounded-lg hover:bg-[#262626] transition-colors text-[#a3a3a3] hover:text-[#fafafa]">
        <Calendar className="w-5 h-5" />
      </button>
      
      <button className="p-2 rounded-lg hover:bg-[#262626] transition-colors text-[#a3a3a3] hover:text-[#fafafa]">
        <Tag className="w-5 h-5" />
      </button>
      
      <div className="flex-1" />
      
      <button className="p-2 rounded-lg hover:bg-[#262626] transition-colors text-[#a3a3a3] hover:text-[#fafafa]">
        <Settings className="w-5 h-5" />
      </button>
    </aside>
  );
}
