export type ThemeMode = 'dark' | 'light';

export type SupportedLanguage =
  | 'c'
  | 'cpp'
  | 'java'
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'go'
  | 'rust'
  | 'php';

export type AppFile = {
  id: string;
  name: string;
  language: SupportedLanguage;
  code: string;
  updatedAt: string;
};

export type Project = {
  id: string;
  name: string;
  files: AppFile[];
  activeFileId: string;
  createdAt: string;
  updatedAt: string;
};

export type ExecutionRecord = {
  id: string;
  projectName: string;
  fileName: string;
  language: SupportedLanguage;
  status: string;
  stdin: string;
  stdout: string;
  stderr: string;
  time: string;
  memory: number | null;
  createdAt: string;
};

export type UserProfile = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
};

export type Toast = {
  id: string;
  tone: 'success' | 'error' | 'info';
  message: string;
};
