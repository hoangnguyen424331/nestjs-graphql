import { Resolver, Query, Args, Int, Mutation } from '@nestjs/graphql';
import {
  CreateUserInput,
  UpdateUserInput,
  User,
} from 'src/modules/user/user.dto';
import { UserService } from 'src/modules/user/user.service';

@Resolver()
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [User], { name: 'users' })
  async findAllUsers() {
    return this.userService.findAllUsers();
  }

  @Query(() => User, { name: 'user' })
  async findUserById(@Args('id', { type: () => Int }) id: number) {
    return this.userService.findUserById(id);
  }

  @Mutation(() => User)
  async createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.userService.createUser(createUserInput);
  }

  @Mutation(() => User)
  async updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput) {
    return this.userService.updateUserInput(updateUserInput);
  }

  @Mutation(() => User)
  async removeUser(@Args('id', { type: () => Int }) id: number) {
    return this.userService.removeUser(id);
  }
}
