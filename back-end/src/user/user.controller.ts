import {Body,Controller,Get,Post,Query,} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './entities/user.entity';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() body: Partial<User>) {
    return this.userService.create(body);
  }

  @Get('by-email')
  findByEmail(@Query('email') email: string) {
    return this.userService.findByEmail(email);
  }
}
