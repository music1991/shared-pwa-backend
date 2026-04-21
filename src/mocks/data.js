import bcrypt from 'bcrypt';

const passwordHash = await bcrypt.hash('hola123', 10);

export const mockUsers = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    name: 'Admin',
    email: 'admin@test.com',
    password: passwordHash,
    role: 'admin',
    created_at: '2026-04-21T10:00:00.000Z',
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    name: 'Employee',
    email: 'employee@test.com',
    password: passwordHash,
    role: 'employee',
    created_at: '2026-04-21T10:05:00.000Z',
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    name: 'User One',
    email: 'user1@test.com',
    password: passwordHash,
    role: 'user',
    created_at: '2026-04-21T10:10:00.000Z',
  },
  {
    id: '44444444-4444-4444-4444-444444444444',
    name: 'User Two',
    email: 'user2@test.com',
    password: passwordHash,
    role: 'user',
    created_at: '2026-04-21T10:15:00.000Z',
  },
];

export const mockPushSubscriptions = [];
export const mockNotifications = [];