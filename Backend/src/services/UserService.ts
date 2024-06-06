import { UserRepository } from '../repositories/UserRepository.ts';

export class UserService {
  static async getUsers() {
    return await UserRepository.find();
  }
}
