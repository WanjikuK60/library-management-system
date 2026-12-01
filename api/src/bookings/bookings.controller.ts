import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CreateSpaceBookingDto } from './dto/create-space-booking.dto';
import { BookingsService } from './bookings.service';

interface AuthenticatedRequest extends Request {
  user: { id: string };
}

@Controller('bookings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Req() request: AuthenticatedRequest, @Body() data: CreateSpaceBookingDto) {
    return this.bookingsService.create(request.user.id, data);
  }

  @Get('admin')
  @Roles('LIBRARIAN')
  findAll() {
    return this.bookingsService.findAll();
  }
}
