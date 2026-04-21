import { listUsersRepository } from './user.repository.js';

export const listUsersService = async () => {
  return await listUsersRepository();
};