import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Authentication')
@Controller('api')
export class AuthController {
  @Post('tokens')
  @ApiOperation({
    summary:
      'Generate Access Token for ProofEasy',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        username: {
          type: 'string',
          example: 'proofeasy_api_user',
        },
        password: {
          type: 'string',
          example: 'proofeasy_api_password',
        },
      },
      required: ['username', 'password'],
    },
  })
  login(@Body() body: any) {
    if (!body.username || !body.password) {
      return {
        success: false,
        message:
          'username and password are required',
      };
    }

    return {
      access_token:
        'proofeasy-demo-token',
      token_type: 'Bearer',
      expires_in: 3600,
      expires_at: new Date(
        Date.now() + 3600 * 1000,
      ).toISOString(),
      refresh_token:
        'proofeasy-refresh-token',
    };
  }
}