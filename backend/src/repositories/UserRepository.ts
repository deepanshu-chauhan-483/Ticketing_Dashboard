import { User, IUser } from "../models/User";

export class UserRepository {
  static async findOrCreateByEmail(email: string, name?: string) {
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ email, name });
    }
    return user;
  }

  static async findById(id: string) {
    return User.findById(id);
  }
}
