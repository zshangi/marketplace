import { ApiProperty } from '@nestjs/swagger';

export class VerifyProductDto {
  @ApiProperty({
    enum: ['OFFICIAL', 'UNOFFICIAL', 'REJECTED'],
  })
  status: 'OFFICIAL' | 'UNOFFICIAL' | 'REJECTED';
}