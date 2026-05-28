import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;

  @ApiProperty({ enum: ['ADMIN', 'SUPPLIER', 'CUSTOMER'] })
  role: 'ADMIN' | 'SUPPLIER' | 'CUSTOMER';

  @ApiProperty({ required: false })
  name?: string;
}