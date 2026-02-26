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
  conversation_id: string;
  sender_type: string;
  content: string;
  created_at: string;
};

type Escalation = {
  id: string;
  reason: string;
  reason_category: string;
  status: string;
  priority: string;
  assigned_to?: string;
  resolution_note?: string;
  created_at: string;
};

type Profile = {
  id: string;
  email: string;
  full_name?: string;
  role: 'owner' | 'admin' | 'agent';
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export const mockStore: {
  conversations: Conversation[];
  messages: Message[];
  escalations: Escalation[];
  profiles: Profile[];
} = {
  conversations: [],
  messages: [],
  escalations: [],
  profiles: [
    {
      id: 'demo-user',
      email: 'demo@friday.ai',
      full_name: 'Friday Demo Admin',
      role: 'admin',
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ],
};
