import { getLanguage } from '../data/languages';
import { ExecutionRecord, Project, SupportedLanguage } from '../types';
import { createId } from '../utils/storage';

const apiBase = import.meta.env.VITE_JUDGE0_URL ?? 'https://ce.judge0.com';

type Judge0Submission = {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  time: string | null;
  memory: number | null;
  status?: { id: number; description: string };
};

function encode(value: string) {
  return btoa(unescape(encodeURIComponent(value)));
}

function decode(value: string | null) {
  if (!value) return '';
  try {
    return decodeURIComponent(escape(atob(value)));
  } catch {
    return value;
  }
}

async function requestSubmission(token: string): Promise<Judge0Submission> {
  const response = await fetch(
    `${apiBase}/submissions/${token}?base64_encoded=true&fields=stdout,stderr,compile_output,time,memory,status`
  );
  if (!response.ok) {
    throw new Error('Judge0 did not return a valid execution result.');
  }
  return response.json();
}

export async function executeCode(options: {
  code: string;
  stdin: string;
  language: SupportedLanguage;
  project: Project;
  fileName: string;
}): Promise<ExecutionRecord> {
  const language = getLanguage(options.language);
  const response = await fetch(`${apiBase}/submissions?base64_encoded=true&wait=false`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      language_id: language.judge0Id,
      source_code: encode(options.code),
      stdin: encode(options.stdin)
    })
  });

  if (!response.ok) {
    throw new Error('Unable to create a Judge0 submission. Check the API endpoint or network.');
  }

  const { token } = (await response.json()) as { token: string };
  let result = await requestSubmission(token);

  for (let attempt = 0; attempt < 12 && result.status && result.status.id <= 2; attempt += 1) {
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    result = await requestSubmission(token);
  }

  return {
    id: createId('run'),
    projectName: options.project.name,
    fileName: options.fileName,
    language: options.language,
    status: result.status?.description ?? 'Unknown',
    stdin: options.stdin,
    stdout: decode(result.stdout),
    stderr: [decode(result.stderr), decode(result.compile_output)].filter(Boolean).join('\n'),
    time: result.time ?? '0',
    memory: result.memory,
    createdAt: new Date().toISOString()
  };
}
