import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Authentication')
@Controller('api')
export class AuthController {
  @Post('tokens')
  @ApiOperation({ summary: 'Generate Access Token' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        username: {
          type: 'string',
          example: 'proofeasy',
        },
        password: {
          type: 'string',
          example: 'password',
        },
      },
    },
  })
  login(@Body() body: any) {
    return {
      access_token: 'demo-token',
      token_type: 'Bearer',
      expires_in: 3600,
    };
  }
}