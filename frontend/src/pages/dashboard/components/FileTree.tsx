import React from 'react';
import { FileCode, Folder, ChevronRight, ChevronDown } from 'lucide-react';

interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
  language?: string;
}

interface FileTreeProps {
  files: FileNode[];
  onFileSelect: (file: FileNode) => void;
  selectedFileId?: string;
}

export default function FileTree({ files, onFileSelect, selectedFileId }: FileTreeProps) {
  return (
    <div className="text-xs font-medium space-y-1">
      {files.map((node) => (
        <FileTreeNode 
          key={node.id} 
          node={node} 
          onFileSelect={onFileSelect} 
          selectedFileId={selectedFileId} 
          depth={0} 
        />
      ))}
    </div>
  );
}

function FileTreeNode({ node, onFileSelect, selectedFileId, depth }: { 
  node: FileNode, 
  onFileSelect: (file: FileNode) => void, 
  selectedFileId?: string,
  depth: number 
}) {
  const [isOpen, setIsOpen] = React.useState(true);
  const isSelected = selectedFileId === node.id;

  if (node.type === 'folder') {
    return (
      <div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground"
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          <Folder size={14} className="text-yellow-500" />
          <span className="truncate uppercase tracking-wider font-bold">{node.name}</span>
        </button>
        {isOpen && node.children && (
          <div>
            {node.children.map(child => (
              <FileTreeNode 
                key={child.id} 
                node={child} 
                onFileSelect={onFileSelect} 
                selectedFileId={selectedFileId} 
                depth={depth + 1} 
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <button 
      onClick={() => onFileSelect(node)}
      className={`w-full flex items-center gap-2 px-2 py-1.5 transition-all relative ${
        isSelected ? 'bg-primary text-black font-black' : 'hover:bg-white/5 text-muted-foreground hover:text-foreground'
      }`}
      style={{ paddingLeft: `${depth * 12 + 24}px` }}
    >
      {isSelected && <div className="absolute left-0 top-0 bottom-0 w-1 bg-black"></div>}
      <FileCode size={14} className={isSelected ? 'text-black' : 'text-blue-400'} />
      <span className="truncate">{node.name}</span>
    </button>
  );
}
