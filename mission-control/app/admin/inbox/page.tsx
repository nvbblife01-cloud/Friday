"use client";

import { useEffect, useState } from 'react';

type Conversation = {
  id: string;
  channel: string;
  external_id?: string;
  customer_name?: string;
  language?: string;
  created_at: string;
};

type Message = {
  id: string;
  sender_type: string;
  content: string;
  created_at: string;
};

export default function InboxPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [reply, setReply] = useState('');

  const loadConversations = async () => {
    const res = await fetch('/api/conversations').then((r) => r.json());
    setConversations(res.conversations || []);
    if (!selected && res.conversations?.[0]) setSelected(res.conversations[0]);
  };

  const loadMessages = async (conversationId: string) => {
    const res = await fetch(`/api/messages?conversationId=${conversationId}`).then((r) => r.json());
    setMessages(res.messages || []);
  };

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (selected?.id) loadMessages(selected.id);
  }, [selected?.id]);

  const sendReply = async () => {
    if (!selected?.id || !reply.trim()) return;
    await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversation_id: selected.id, sender_type: 'agent', content: reply }),
    });
    setReply('');
    await loadMessages(selected.id);
  };

  const escalate = async () => {
    if (!selected?.id) return;
    await fetch('/api/escalations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reason: `Escalated from conversation ${selected.id}`,
        reason_category: 'customer_request',
        priority: 'high',
        status: 'open',
      }),
    });
    alert('Escalation created');
  };

  return (
    <div className="grid min-h-[80vh] gap-4 md:grid-cols-[320px_1fr]">
      <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
        <h1 className="mb-3 text-lg font-semibold">Conversation Inbox</h1>
        <div className="space-y-2">
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelected(c)}
              className={`w-full rounded-lg border px-3 py-2 text-left ${selected?.id === c.id ? 'border-green-500 bg-zinc-800' : 'border-zinc-800 bg-zinc-950'}`}
            >
              <p className="font-medium">{c.customer_name || c.external_id || 'Unknown'}</p>
              <p className="text-xs text-zinc-400">{c.channel} • {c.language || 'auto'}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-800 p-3">
          <div>
            <p className="font-medium">{selected?.customer_name || selected?.external_id || 'Select a conversation'}</p>
            <p className="text-xs text-zinc-400">{selected?.channel}</p>
          </div>
          <button onClick={escalate} className="rounded-lg bg-red-500/20 px-3 py-1 text-xs text-red-300">Escalate</button>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-3">
          {messages.map((m) => (
            <div key={m.id} className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${m.sender_type === 'customer' ? 'bg-zinc-800' : 'ml-auto bg-green-500 text-black'}`}>
              <p>{m.content}</p>
              <p className="mt-1 text-[10px] opacity-70">{m.sender_type}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2 border-t border-zinc-800 p-3">
          <input
            className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Type reply..."
          />
          <button onClick={sendReply} className="rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400">Send</button>
        </div>
      </section>
    </div>
  );
}
