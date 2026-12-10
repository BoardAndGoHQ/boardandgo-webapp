import { ChatGPTScene } from './chatgpt';
import { ClaudeScene } from './claude';
import { GeminiScene } from './gemini';
import { GrokScene } from './grok';

export type PlatformId = 'chatgpt' | 'claude' | 'gemini' | 'grok';

export const SCENES: Record<PlatformId, (props: { t: number }) => React.ReactNode> = {
  chatgpt: ChatGPTScene,
  claude: ClaudeScene,
  gemini: GeminiScene,
  grok: GrokScene,
};
