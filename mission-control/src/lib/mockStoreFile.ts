import { promises as fs } from 'fs';
import path from 'path';

type MockStore = {
  conversations: any[];
  messages: any[];
  escalations: any[];
  profiles: any[];
};

const storePath = path.join(process.cwd(), '.mock-store.json');

const defaultStore: MockStore = {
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

export async function readMockStore(): Promise<MockStore> {
  try {
    const raw = await fs.readFile(storePath, 'utf8');
    return JSON.parse(raw) as MockStore;
  } catch {
    await writeMockStore(defaultStore);
    return defaultStore;
  }
}

export async function writeMockStore(store: MockStore) {
  await fs.writeFile(storePath, JSON.stringify(store, null, 2), 'utf8');
}
