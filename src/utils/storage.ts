const namespace = 'codeforge';

export function loadJson<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(`${namespace}:${key}`);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJson<T>(key: string, value: T) {
  window.localStorage.setItem(`${namespace}:${key}`, JSON.stringify(value));
}

export function removeJson(key: string) {
  window.localStorage.removeItem(`${namespace}:${key}`);
}

export function createId(prefix: string) {
  return `${prefix}_${crypto.randomUUID()}`;
}
