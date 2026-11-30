import { COMFY_URL, IMAGE_TIMEOUT_MS, POLL_INTERVAL_MS } from './constants';
import type { Workflow } from './workflow';

type HistoryImage = { filename: string; subfolder?: string; type?: string };
type History = Record<
  string,
  { status?: { status_str?: string }; outputs?: Record<string, { images?: HistoryImage[] }> }
>;

export const postPrompt = async (workflow: Workflow): Promise<string> => {
  const response = await fetch(`${COMFY_URL}/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: workflow }),
  });
  if (!response.ok) throw new Error(`ComfyUI /prompt: HTTP ${response.status}`);
  return ((await response.json()) as { prompt_id: string }).prompt_id;
};

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export const waitForImage = async (
  promptId: string,
  timeoutMs = IMAGE_TIMEOUT_MS,
): Promise<Buffer> => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const history = (await (await fetch(`${COMFY_URL}/history/${promptId}`)).json()) as History;
    const entry = history[promptId];
    if (entry !== undefined) {
      if (entry.status?.status_str === 'error') throw new Error(`ComfyUI a echoue: ${promptId}`);
      for (const output of Object.values(entry.outputs ?? {})) {
        for (const image of output.images ?? []) {
          const query = new URLSearchParams({
            filename: image.filename,
            subfolder: image.subfolder ?? '',
            type: image.type ?? 'output',
          });
          const view = await fetch(`${COMFY_URL}/view?${query.toString()}`);
          return Buffer.from(await view.arrayBuffer());
        }
      }
    }
    await wait(POLL_INTERVAL_MS);
  }
  throw new Error(`Aucune image apres ${timeoutMs / 1000}s pour ${promptId}`);
};
