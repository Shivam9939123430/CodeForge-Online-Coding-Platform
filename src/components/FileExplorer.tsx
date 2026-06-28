import { FileCode2, Folder, Plus } from 'lucide-react';
import { Project } from '../types';

type Props = {
  project: Project;
  activeFileId: string;
  onSelectFile: (fileId: string) => void;
  onAddFile: () => void;
};

export function FileExplorer({ project, activeFileId, onSelectFile, onAddFile }: Props) {
  return (
    <aside className="explorer glass">
      <div className="panel-title">
        <span><Folder size={16} /> Explorer</span>
        <button className="mini-button" onClick={onAddFile} title="Add file">
          <Plus size={15} />
        </button>
      </div>
      {project.files.map((file) => (
        <button
          key={file.id}
          className={file.id === activeFileId ? 'file-item active' : 'file-item'}
          onClick={() => onSelectFile(file.id)}
        >
          <FileCode2 size={16} />
          <span>{file.name}</span>
        </button>
      ))}
    </aside>
  );
}
