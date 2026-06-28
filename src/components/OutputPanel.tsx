import { Cpu, Loader2, TerminalSquare } from 'lucide-react';
import { ExecutionRecord } from '../types';

type Props = {
  stdin: string;
  onStdinChange: (value: string) => void;
  result?: ExecutionRecord;
  isRunning: boolean;
  activeLanguage: string;
};

export function OutputPanel({ stdin, onStdinChange, result, isRunning, activeLanguage }: Props) {
  const hasStdout = Boolean(result?.stdout.trim());
  const hasStderr = Boolean(result?.stderr.trim());
  const hasError = Boolean(result && result.status !== 'Accepted' && (hasStderr || result.status.includes('Error')));

  return (
    <aside className="output-panel glass">
      <div className="panel-title">
        <span><TerminalSquare size={16} /> Console</span>
        <small>{activeLanguage}</small>
      </div>
      <label className="field-label" htmlFor="stdin">stdin</label>
      <textarea id="stdin" value={stdin} onChange={(event) => onStdinChange(event.target.value)} />
      <div className="result-head">
        <strong>Output</strong>
        {isRunning ? <Loader2 className="spin" size={16} /> : <Cpu size={16} />}
      </div>
      <div className="terminal-output">
        {isRunning && <pre>Submitting to Judge0...</pre>}
        {!isRunning && !result && <pre>Run a file to see stdout and stderr.</pre>}
        {!isRunning && result && (
          <>
            {hasStdout && (
              <section>
                <span>stdout</span>
                <pre>{result.stdout}</pre>
              </section>
            )}
            {hasStderr && (
              <section className="stderr-block">
                <span>stderr</span>
                <pre>{result.stderr}</pre>
              </section>
            )}
            {!hasStdout && !hasStderr && <pre>{result.status}</pre>}
            {hasError && (
              <p className="error-hint">
                Runtime input mismatch: check stdin values and expected input types.
              </p>
            )}
          </>
        )}
      </div>
      <div className="run-stats">
        <span>Status: {result?.status ?? 'Idle'}</span>
        <span>Time: {result?.time ?? '0'}s</span>
        <span>Memory: {result?.memory ?? 0} KB</span>
      </div>
    </aside>
  );
}
