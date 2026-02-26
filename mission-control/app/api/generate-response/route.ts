import { NextRequest, NextResponse } from 'next/server';
import { mockPricing, mockTemplates } from '@/src/lib/mockData';

type Body = {
  message?: string;
  language?: 'th' | 'en' | 'auto';
  customerName?: string;
};

function fallbackReply(message = '', language: Body['language'] = 'auto', customerName?: string) {
  const pricing = mockPricing[0];
  const template = mockTemplates[1];
  const isThai = language === 'th' || /[\u0E00-\u0E7F]/.test(message);

  if (isThai) {
    return `สวัสดี${customerName ? `คุณ${customerName}` : 'ค่ะ'} 😊\n${template.content_th}\nแพ็กเกจแนะนำ: ${pricing.name_th} เริ่มต้น ${pricing.price.toLocaleString()} บาท`;
  }

  return `Hi${customerName ? ` ${customerName}` : ''}! 😊\n${template.content}\nRecommended plan: ${pricing.name} starts at THB ${pricing.price.toLocaleString()}.`;
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as Body;
  const message = body.message ?? '';
  const language = body.language ?? 'auto';
  const customerName = body.customerName;

  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

  if (!apiKey) {
    return NextResponse.json({ ok: true, source: 'mock', response: fallbackReply(message, language, customerName) });
  }

  try {
    const system = `You are Friday AI customer support assistant for a fitness business.
Use concise, friendly tone. If uncertain, ask clarifying question or flag escalation.
Current pricing snapshot: ${JSON.stringify(mockPricing)}
Templates snapshot: ${JSON.stringify(mockTemplates)}`;

    const userPrompt = `Customer message: ${message}\nPreferred language: ${language}\nCustomer name: ${customerName || '-'}\nReturn only the final reply text.`;

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ ok: false, source: 'openai', error: errText, response: fallbackReply(message, language, customerName) }, { status: 200 });
    }

    const data = await res.json();
    const response = data?.choices?.[0]?.message?.content?.trim() || fallbackReply(message, language, customerName);
    return NextResponse.json({ ok: true, source: 'openai', response });
  } catch {
    return NextResponse.json({ ok: true, source: 'mock-fallback', response: fallbackReply(message, language, customerName) });
  }
}
