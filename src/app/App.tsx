import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Code2,
  Command,
  FolderPlus,
  LayoutDashboard,
  LogOut,
  Moon,
  Play,
  Plus,
  Save,
  Sun,
  User,
  Zap
} from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { FileExplorer } from '../components/FileExplorer';
import { OutputPanel } from '../components/OutputPanel';
import { ProfilePanel } from '../components/ProfilePanel';
import { ToastStack } from '../components/ToastStack';
import { languages, getLanguage } from '../data/languages';
import { executeCode } from '../services/judge0';
import { AppFile, ExecutionRecord, Project, SupportedLanguage, ThemeMode, Toast, UserProfile } from '../types';
import { createId, loadJson, removeJson, saveJson } from '../utils/storage';

const starterProject = (): Project => {
  const language = getLanguage('python');
  const file: AppFile = {
    id: createId('file'),
    name: `main.${language.extension}`,
    language: language.id,
    code: language.template,
    updatedAt: new Date().toISOString()
  };

  return {
    id: createId('project'),
    name: 'Algorithms Lab',
    files: [file],
    activeFileId: file.id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
};

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadJson('theme', 'dark'));
  const [user, setUser] = useState<UserProfile | null>(() => loadJson<UserProfile | null>('user', null));
  const [projects, setProjects] = useState<Project[]>(() => loadJson<Project[]>('projects', [starterProject()]));
  const [activeProjectId, setActiveProjectId] = useState(() => loadJson('active-project', projects[0]?.id ?? ''));
  const [history, setHistory] = useState<ExecutionRecord[]>(() => loadJson<ExecutionRecord[]>('history', []));
  const [stdin, setStdin] = useState(() => loadJson('stdin', 'CodeForge'));
  const [view, setView] = useState<'workspace' | 'dashboard' | 'profile'>('workspace');
  const [isRunning, setIsRunning] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const activeProject = useMemo(
    () => projects.find((project) => project.id === activeProjectId) ?? projects[0],
    [activeProjectId, projects]
  );
  const activeFile = activeProject?.files.find((file) => file.id === activeProject.activeFileId) ?? activeProject?.files[0];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveJson('theme', theme);
  }, [theme]);

  useEffect(() => saveJson('projects', projects), [projects]);
  useEffect(() => saveJson('history', history.slice(0, 30)), [history]);
  useEffect(() => saveJson('active-project', activeProjectId), [activeProjectId]);
  useEffect(() => saveJson('stdin', stdin), [stdin]);

  const notify = (message: string, tone: Toast['tone'] = 'info') => {
    const toast = { id: createId('toast'), message, tone };
    setToasts((items) => [...items, toast]);
    window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== toast.id)), 3200);
  };

  const updateProject = (projectId: string, updater: (project: Project) => Project) => {
    setProjects((items) =>
      items.map((project) =>
        project.id === projectId ? { ...updater(project), updatedAt: new Date().toISOString() } : project
      )
    );
  };

  const updateActiveFile = (updates: Partial<AppFile>) => {
    if (!activeProject || !activeFile) return;
    updateProject(activeProject.id, (project) => ({
      ...project,
      files: project.files.map((file) =>
        file.id === activeFile.id ? { ...file, ...updates, updatedAt: new Date().toISOString() } : file
      )
    }));
  };

  const createProject = () => {
    const next = starterProject();
    next.name = `Project ${projects.length + 1}`;
    setProjects((items) => [next, ...items]);
    setActiveProjectId(next.id);
    setView('workspace');
    notify('Project created', 'success');
  };

  const addFile = (languageId: SupportedLanguage) => {
    if (!activeProject) return;
    const language = getLanguage(languageId);
    const file: AppFile = {
      id: createId('file'),
      name: `main.${language.extension}`,
      language: language.id,
      code: language.template,
      updatedAt: new Date().toISOString()
    };
    updateProject(activeProject.id, (project) => ({
      ...project,
      files: [...project.files, file],
      activeFileId: file.id
    }));
  };

  const changeLanguage = (languageId: SupportedLanguage) => {
    const language = getLanguage(languageId);
    updateActiveFile({
      language: language.id,
      name: activeFile?.name.replace(/\.[^.]+$/, `.${language.extension}`) ?? `main.${language.extension}`,
      code: language.template
    });
    notify(`${language.label} template loaded`, 'success');
  };

  const runCode = async () => {
    if (!activeProject || !activeFile || isRunning) return;
    setIsRunning(true);
    setView('workspace');
    try {
      const result = await executeCode({
        code: activeFile.code,
        stdin,
        language: activeFile.language,
        project: activeProject,
        fileName: activeFile.name
      });
      setHistory((items) => [result, ...items].slice(0, 30));
      notify(result.status === 'Accepted' ? 'Execution finished' : result.status, result.stderr ? 'error' : 'success');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Execution failed', 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const saveNow = () => {
    saveJson('projects', projects);
    notify('Workspace saved locally', 'success');
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        saveNow();
      }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        void runCode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleAuth = (email: string, name: string) => {
    const profile = { id: createId('user'), email, name, createdAt: new Date().toISOString() };
    setUser(profile);
    saveJson('user', profile);
    notify('Signed in locally', 'success');
  };

  const signOut = () => {
    setUser(null);
    removeJson('user');
    notify('Signed out', 'info');
  };

  const latestRun = history[0];

  return (
    <main className="app-shell">
      <ToastStack toasts={toasts} />
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Zap size={20} />
          </div>
          <div>
            <strong>CodeForge</strong>
            <span>Online IDE MVP</span>
          </div>
        </div>
        <button className={view === 'workspace' ? 'nav-item active' : 'nav-item'} onClick={() => setView('workspace')}>
          <Code2 size={18} /> Workspace
        </button>
        <button className={view === 'dashboard' ? 'nav-item active' : 'nav-item'} onClick={() => setView('dashboard')}>
          <LayoutDashboard size={18} /> Dashboard
        </button>
        <button className={view === 'profile' ? 'nav-item active' : 'nav-item'} onClick={() => setView('profile')}>
          <User size={18} /> Profile
        </button>
        <div className="sidebar-spacer" />
        <button className="nav-item" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />} {theme === 'dark' ? 'Light' : 'Dark'} mode
        </button>
        {user && (
          <button className="nav-item" onClick={signOut}>
            <LogOut size={18} /> Sign out
          </button>
        )}
      </aside>

      <section className="main-stage">
        <header className="topbar">
          <div>
            <p className="eyebrow">Free-tier friendly coding workspace</p>
            <h1>{view === 'workspace' ? activeProject?.name : view === 'dashboard' ? 'Dashboard' : 'Profile'}</h1>
          </div>
          <div className="toolbar">
            <select
              aria-label="Project"
              value={activeProject?.id}
              onChange={(event) => setActiveProjectId(event.target.value)}
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
            <button className="icon-button" onClick={createProject} title="New project">
              <FolderPlus size={18} />
            </button>
            <button className="icon-button" onClick={saveNow} title="Save">
              <Save size={18} />
            </button>
            <button className="run-button" onClick={() => void runCode()} disabled={isRunning}>
              <Play size={18} /> {isRunning ? 'Running...' : 'Run'}
            </button>
          </div>
        </header>

        {view === 'workspace' && activeProject && activeFile && (
          <div className="workspace-grid">
            <FileExplorer
              project={activeProject}
              activeFileId={activeFile.id}
              onSelectFile={(fileId) => updateProject(activeProject.id, (project) => ({ ...project, activeFileId: fileId }))}
              onAddFile={() => addFile(activeFile.language)}
            />
            <section className="editor-panel glass">
              <div className="tab-row">
                {activeProject.files.map((file) => (
                  <button
                    key={file.id}
                    className={file.id === activeFile.id ? 'editor-tab active' : 'editor-tab'}
                    onClick={() => updateProject(activeProject.id, (project) => ({ ...project, activeFileId: file.id }))}
                  >
                    {file.name}
                  </button>
                ))}
                <button className="tab-add" onClick={() => addFile(activeFile.language)} title="Add file">
                  <Plus size={16} />
                </button>
              </div>
              <div className="editor-actions">
                <select
                  aria-label="Language"
                  value={activeFile.language}
                  onChange={(event) => changeLanguage(event.target.value as SupportedLanguage)}
                >
                  {languages.map((language) => (
                    <option key={language.id} value={language.id}>
                      {language.label}
                    </option>
                  ))}
                </select>
                <span className="shortcut">
                  <Command size={14} /> Ctrl+S saves / Ctrl+Enter runs
                </span>
              </div>
              <CodeEditor file={activeFile} theme={theme} onChange={(code) => updateActiveFile({ code })} />
            </section>
            <OutputPanel
              stdin={stdin}
              onStdinChange={setStdin}
              result={latestRun}
              isRunning={isRunning}
              activeLanguage={getLanguage(activeFile.language).label}
            />
          </div>
        )}

        {view === 'dashboard' && (
          <section className="dashboard-grid">
            <div className="metric glass">
              <Activity size={20} />
              <span>Runs</span>
              <strong>{history.length}</strong>
            </div>
            <div className="metric glass">
              <Code2 size={20} />
              <span>Projects</span>
              <strong>{projects.length}</strong>
            </div>
            <div className="list-panel glass">
              <h2>Recent projects</h2>
              {projects.map((project) => (
                <button
                  className="project-row"
                  key={project.id}
                  onClick={() => {
                    setActiveProjectId(project.id);
                    setView('workspace');
                  }}
                >
                  <span>{project.name}</span>
                  <small>{project.files.length} files / {new Date(project.updatedAt).toLocaleString()}</small>
                </button>
              ))}
            </div>
            <div className="list-panel glass">
              <h2>Execution history</h2>
              {history.length === 0 && <p className="empty-state">Run code to populate this timeline.</p>}
              {history.map((run) => (
                <div className="history-row" key={run.id}>
                  <span>{run.fileName}</span>
                  <small>{run.status} / {run.time}s / {run.memory ?? 0} KB</small>
                </div>
              ))}
            </div>
          </section>
        )}

        {view === 'profile' && <ProfilePanel user={user} onAuth={handleAuth} />}

        <footer className="site-footer glass">
          <div>
            <strong>Shivam Bharti</strong>
            <span>Copyright (c) 2026 Shivam Bharti. All rights reserved.</span>
          </div>
          <address>
            <a href="tel:+916299226105">6299226105</a>
            <a href="mailto:SHIVAMBHARTI9939@GMAIL.COM">SHIVAMBHARTI9939@GMAIL.COM</a>
          </address>
        </footer>
      </section>
    </main>
  );
}
