import { CreateUserInput, UpdateUserInput } from './user.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  users = [
    {
      id: 1,
      name: 'John Doe',
      email: '',
      password: 'hashedpassword',
      createdAt: new Date(),
    },
    {
      id: 2,
      name: 'John Do2',
      email: '',
      password: 'hashedpassword',
      createdAt: new Date(),
    },
  ];
  findAllUsers() {
    return Promise.resolve(this.users);
  }

  findUserById(id: number) {
    return Promise.resolve(this.users.find((user) => user.id === id));
  }

  createUser(createUserInput: CreateUserInput) {
    const newUser = {
      id: this.users.length + 1,
      ...createUserInput,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return Promise.resolve(newUser);
  }

  updateUserInput(updateUserInput: UpdateUserInput) {
    const userIndex = this.users.findIndex(
      (user) => user.id === updateUserInput.id,
    );
    if (userIndex === -1) {
      return null;
    }
    const updatedUser = {
      ...this.users[userIndex],
      ...updateUserInput,
    };
    this.users[userIndex] = updatedUser;
    return Promise.resolve(updatedUser);
  }

  removeUser(id: number) {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return null;
    }
    const removedUser = this.users.splice(userIndex, 1)[0];
    return Promise.resolve(removedUser);
  }
}
