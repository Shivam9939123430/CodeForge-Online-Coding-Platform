import Editor from '@monaco-editor/react';
import { getLanguage } from '../data/languages';
import { AppFile, ThemeMode } from '../types';

type Props = {
  file: AppFile;
  theme: ThemeMode;
  onChange: (code: string) => void;
};

export function CodeEditor({ file, theme, onChange }: Props) {
  return (
    <div className="monaco-frame">
      <Editor
        key={file.id}
        language={getLanguage(file.language).monacoLanguage}
        value={file.code}
        theme={theme === 'dark' ? 'vs-dark' : 'light'}
        onChange={(value) => onChange(value ?? '')}
        options={{
          automaticLayout: true,
          fontSize: 14,
          fontFamily: 'JetBrains Mono, Consolas, monospace',
          lineNumbers: 'on',
          minimap: { enabled: false },
          padding: { top: 16, bottom: 16 },
          smoothScrolling: true,
          tabSize: 2,
          wordWrap: 'on'
        }}
      />
    </div>
  );
}
