import * as argon2 from 'argon2';

export class Member {
  readonly name: string;
  readonly passwordHash: string;
  readonly address: string;

  private constructor(name: string, passwordHash: string, address: string) {
    this.name = name;
    this.passwordHash = passwordHash;
    this.address = address;
  }

  static async create(name: string, password: string, address: string): Promise<Member> {
    const passwordHash = await argon2.hash(password);
    return new Member(name, passwordHash, address);
  }

  toCreateData() {
    return {
      name: this.name,
      passwordHash: this.passwordHash,
      address: this.address,
    };
  }
}
