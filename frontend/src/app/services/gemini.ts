const API_KEY_STORAGE = 'offer_letter_gemini_key';

export function getGeminiApiKey(): string | null {
  return localStorage.getItem(API_KEY_STORAGE);
}

export function setGeminiApiKey(key: string): void {
  localStorage.setItem(API_KEY_STORAGE, key);
}

export function hasGeminiApiKey(): boolean {
  const k = getGeminiApiKey();
  return !!k && k.length > 10;
}

interface GeminiResponse {
  candidates: { content: { parts: { text: string }[] } }[];
}

async function callGemini(prompt: string): Promise<string> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) throw new Error('No Gemini API key configured');

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
      }),
    }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as any)?.error?.message ?? `Gemini API error ${res.status}`);
  }

  const data: GeminiResponse = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
}

export interface AiSuggestion {
  type: 'text' | 'style' | 'layout';
  field?: string;
  value: string;
  label: string;
}

export async function generateFieldSuggestions(
  query: string,
  context: { templateName: string; existingFields: Record<string, string> }
): Promise<AiSuggestion[]> {
  const fieldSummary = Object.entries(context.existingFields)
    .map(([k, v]) => `${k}: "${v}"`)
    .join('\n');

  const prompt = `You are an expert HR document assistant for an offer letter generator app called "Offer Letter".

Template: ${context.templateName}
Current field values:
${fieldSummary}

User request: "${query}"

Respond with a JSON array of suggestions. Each suggestion has:
- type: "text" (change a field value) or "style" (visual change suggestion)
- field: the field ID to change (only for type "text")
- value: the new value or style description
- label: a short human-readable label for the suggestion

Focus on practical, professional suggestions. Return ONLY valid JSON, no explanation.

Example response:
[
  {"type":"text","field":"company-name","value":"Acme Technologies Inc.","label":"Update company name"},
  {"type":"text","field":"val-salary","value":"$95,000 USD","label":"Competitive salary range"}
]`;

  const raw = await callGemini(prompt);
  // Extract JSON from response
  const jsonMatch = raw.match(/\[[\s\S]*\]/);
  if (!jsonMatch) return [];
  return JSON.parse(jsonMatch[0]) as AiSuggestion[];
}

export async function generateTextContent(
  fieldType: string,
  context: Record<string, string>
): Promise<string> {
  const contextStr = Object.entries(context)
    .filter(([, v]) => v && !v.toLowerCase().includes('candidate') && !v.toLowerCase().includes('company'))
    .map(([k, v]) => `${k}: ${v}`)
    .join(', ');

  const prompt = `You are an expert HR document writer. Generate professional content for the "${fieldType}" field of an employment offer letter.
Context: ${contextStr}
Return only the field value text, no explanation, no quotes.`;

  return callGemini(prompt);
}

export async function generateCoverLetter(context: {
  companyName: string;
  jobTitle: string;
  candidateName: string;
  startDate: string;
  salary: string;
}): Promise<string> {
  const prompt = `Write a professional employment offer letter body paragraph (2-3 sentences) for:
- Company: ${context.companyName}
- Job Title: ${context.jobTitle}
- Candidate: ${context.candidateName}
- Start Date: ${context.startDate}
- Salary: ${context.salary}

Write in formal business English. Return only the paragraph text.`;

  return callGemini(prompt);
}
