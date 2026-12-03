import { codeToHtml } from 'shiki';
import type { CodeSnippet } from '@/types/curriculum';

const LANG_ALIAS: Record<CodeSnippet['language'], string> = {
  ts: 'typescript',
  js: 'javascript',
  php: 'php',
  sql: 'sql',
  yaml: 'yaml',
  nginx: 'nginx',
  bash: 'bash',
  json: 'json',
  dockerfile: 'dockerfile',
};

export async function highlightCode(
  code: string,
  language: CodeSnippet['language'],
): Promise<string> {
  'use cache';
  try {
    return await codeToHtml(code.trim(), {
      lang: LANG_ALIAS[language] ?? 'text',
      theme: 'github-dark-default',
    });
  } catch {
    return '';
  }
}
