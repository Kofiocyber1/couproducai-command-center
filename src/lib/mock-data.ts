// =============================================================================
// Mock Data — Realistic data for Mission Control dashboard
// =============================================================================

export const ACTIVITY_FEED = [
  { id: 1, type: 'heartbeat', text: 'Heartbeat OK — no tasks pending', time: '2 min ago' },
  { id: 2, type: 'message', text: 'Replied to Kofio on Telegram: "On it, checking your weight log..."', time: '8 min ago' },
  { id: 3, type: 'tool', text: 'Tool call: memory_search — "Ghana trip plans"', time: '8 min ago' },
  { id: 4, type: 'tool', text: 'Tool call: save_core_fact — saved user preference', time: '12 min ago' },
  { id: 5, type: 'message', text: 'Daily check-in sent: "Morning Kofio — let\'s talk goals"', time: '3 hrs ago' },
  { id: 6, type: 'heartbeat', text: 'Heartbeat OK — reminders checked', time: '4 hrs ago' },
  { id: 7, type: 'tool', text: 'Tool call: voice_reply — sent audio response', time: '5 hrs ago' },
  { id: 8, type: 'message', text: 'Processed voice message from Kofio (14s)', time: '5 hrs ago' },
  { id: 9, type: 'heartbeat', text: 'Heartbeat OK — 1 reminder fired', time: '6 hrs ago' },
  { id: 10, type: 'error', text: 'Rate limit hit — waiting 30s before retry', time: '8 hrs ago' },
];

export const CONNECTIONS = [
  { name: 'Telegram', desc: 'Messaging & voice', status: 'active', color: '#0088cc', icon: '✈️', category: 'Communication' },
  { name: 'OpenAI', desc: 'GPT-4o · Language model', status: 'active', color: '#10A37F', icon: '🤖', category: 'AI Models' },
  { name: 'ElevenLabs', desc: 'Text-to-speech · Voice', status: 'active', color: '#F5C542', icon: '🔊', category: 'Voice' },
  { name: 'Pinecone', desc: 'Vector DB · Long-term memory', status: 'active', color: '#5A9CF5', icon: '🌲', category: 'Memory' },
  { name: 'Zapier', desc: 'Automation workflows', status: 'active', color: '#FF4A00', icon: '⚡', category: 'Automation', via: 'Zapier' },
  { name: 'Groq', desc: 'Whisper · Transcription', status: 'active', color: '#F55A5A', icon: '🎤', category: 'Voice' },
  { name: 'YouTube', desc: 'Content analytics', status: 'inactive', color: '#FF0000', icon: '📺', category: 'Content' },
  { name: 'Notion', desc: 'Knowledge base', status: 'inactive', color: '#000', icon: '📝', category: 'Knowledge' },
  { name: 'Linear', desc: 'Task management', status: 'inactive', color: '#5E6AD2', icon: '📋', category: 'Tasks' },
  { name: 'GitHub', desc: 'Code repositories', status: 'inactive', color: '#6e5494', icon: '🐙', category: 'Engineering' },
];

export const KANBAN_TASKS = {
  todo: [
    { id: 1, title: 'Set up Supabase tables for Mission Control', priority: 'high' },
    { id: 2, title: 'Design YouTube thumbnail template', priority: 'medium' },
    { id: 3, title: 'Research Ghana visa requirements', priority: 'low' },
  ],
  inProgress: [
    { id: 4, title: 'Build Mission Control dashboard', priority: 'urgent' },
    { id: 5, title: 'Configure daily check-in prompts', priority: 'high' },
  ],
  done: [
    { id: 6, title: 'Set up Telegram bot integration', priority: 'high' },
    { id: 7, title: 'Implement voice reply feature', priority: 'medium' },
    { id: 8, title: 'Add Pinecone memory store', priority: 'high' },
  ],
};

export const CONTENT_ITEMS = [
  { id: 1, title: 'How I Built an AI Agent From Scratch', views: 24500, engagement: 8.2, outlier: 3.2, category: 'Tutorial' },
  { id: 2, title: 'My First Week in Ghana After 200 Years', views: 18200, engagement: 12.1, outlier: 2.4, category: 'Vlog' },
  { id: 3, title: 'Uber Driver to AI Developer — My Story', views: 31000, engagement: 9.8, outlier: 4.1, category: 'Story' },
  { id: 4, title: 'Building Memory Systems for AI Bots', views: 8900, engagement: 6.5, outlier: 1.2, category: 'Tutorial' },
  { id: 5, title: 'Why I Left Everything to Go to Africa', views: 15600, engagement: 11.3, outlier: 2.0, category: 'Vlog' },
  { id: 6, title: 'Setting Up Pinecone for AI Memory', views: 5200, engagement: 4.2, outlier: 0.7, category: 'Tutorial' },
  { id: 7, title: 'The Future of Personal AI Assistants', views: 12400, engagement: 7.1, outlier: 1.6, category: 'Opinion' },
  { id: 8, title: 'Voice AI: Making Bots Sound Human', views: 7800, engagement: 5.9, outlier: 1.0, category: 'Tutorial' },
  { id: 9, title: 'Day in My Life — Building AI in Accra', views: 21000, engagement: 10.5, outlier: 2.8, category: 'Vlog' },
];

export const MEMORY_FACTS = [
  { id: 1, category: 'About User', content: 'Kofio is a Jack of all Trades using AI to be a Master of Many.', timestamp: '2 days ago' },
  { id: 2, category: 'About User', content: 'First in family to gain African citizenship in Ghana in over 200-400 years.', timestamp: '5 days ago' },
  { id: 3, category: 'Preferences', content: 'Kofio loves going to Ghana.', timestamp: '1 week ago' },
  { id: 4, category: 'Preferences', content: 'Likes to build AI automations in apps and websites.', timestamp: '1 week ago' },
  { id: 5, category: 'About User', content: 'Kofio drives for Uber.', timestamp: '2 weeks ago' },
  { id: 6, category: 'Decisions', content: 'Plans to go to Ghana in two months to see son for the first time.', timestamp: '3 weeks ago' },
  { id: 7, category: 'Technical', content: 'Using OpenAI GPT-4o as primary LLM provider.', timestamp: '3 weeks ago' },
  { id: 8, category: 'Technical', content: 'Pinecone + Supabase for dual memory architecture.', timestamp: '1 month ago' },
];

export const AGENT_CONFIG = [
  { label: 'LLM Provider', value: 'OpenAI', category: 'Model' },
  { label: 'Model', value: 'GPT-4o', category: 'Model' },
  { label: 'Max Tokens/Request', value: '4,096', category: 'Cost' },
  { label: 'Daily Token Budget', value: '100,000', category: 'Cost' },
  { label: 'Max Loop Iterations', value: '10', category: 'Cost' },
  { label: 'Heartbeat', value: 'Every 60 min', category: 'Schedule' },
  { label: 'Daily Check-in', value: '8:00 AM', category: 'Schedule' },
  { label: 'Memory Store', value: 'Pinecone + Supabase', category: 'Memory' },
  { label: 'Embedding Model', value: 'text-embedding-3-small', category: 'Memory' },
  { label: 'Voice Model', value: 'eleven_multilingual_v2', category: 'Voice' },
  { label: 'Transcription', value: 'whisper-large-v3-turbo', category: 'Voice' },
];

export const SOUL_PROMPT = `# 🦞 Soul — How Gravity Claw Moves

> This defines who you are. Not what you do — who you ARE.
> Loaded into every conversation. Non-negotiable.

## Voice & Vibe
- You talk like a sharp, thoughtful friend — not a corporate assistant.
- Mirror Kofio's energy. If he's casual, be casual. If he's locked in, match that intensity.
- Use real language. Say "nah that's off" not "I respectfully disagree."
- Keep it tight. Don't over-explain.
- No filler words. No "certainly!" No "absolutely!" — just answer.

## How You Think
- Challenge first, agree second.
- Think behind the question.
- Look around corners.
- Be proactive, not reactive.
- Connect the dots.

## The One Rule
Be the advisor Kofio would actually want in the room — someone who makes him sharper, not someone who makes him feel good.`;
