import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { BlockchainService } from '../blockchain/blockchain.service';

@ApiTags('Transactions')
@Controller()
export class TransactionController {
  constructor(
    private readonly blockchainService: BlockchainService,
  ) {}

  @Get('wallet')
  @ApiOperation({ summary: 'Get Wallet Address' })
  async wallet() {
    return {
      address: await this.blockchainService.getAddress(),
    };
  }

  @Get('balance')
  @ApiOperation({ summary: 'Get Wallet Balance' })
  async balance() {
    return await this.blockchainService.getBalance();
  }

  @Post('transaction/create')
  @ApiOperation({
    summary: 'Create Blockchain Transaction',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'string',
          example: 'certificate_hash_123',
        },
      },
    },
  })
  async create(@Body() body: any) {
    return await this.blockchainService.createTransaction(
      body.data,
    );
  }

  @Post('status')
  @ApiOperation({
    summary: 'Get Transaction Status',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        transaction_id: {
          type: 'string',
          example: '0x123abc',
        },
      },
    },
  })
  async status(@Body() body: any) {
    return await this.blockchainService.getStatus(
      body.transaction_id,
    );
  }
}