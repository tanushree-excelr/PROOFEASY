import {
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { BlockchainService } from '../blockchain/blockchain.service';

@ApiTags('ProofEasy Transactions')
@Controller()
export class TransactionController {
  constructor(
    private readonly blockchainService: BlockchainService,
  ) {}

  @Get('wallet')
  @ApiOperation({
    summary: 'Get Wallet Address',
  })
  async wallet() {
    return await this.blockchainService.getAddress();
  }

  @Get('balance')
  @ApiOperation({
    summary: 'Get Wallet Balance',
  })
  async balance() {
    return await this.blockchainService.getBalance();
  }

  @Post('transaction/create')
  @ApiOperation({
    summary:
      'Store ProofEasy document metadata on MST Blockchain',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'string',
          example:
            'CERT001|HASH123456789|UNIVERSITY001',
        },
      },
      required: ['data'],
    },
  })
  async create(@Body() body: any) {
    if (!body.data) {
      return {
        success: false,
        message: 'Data is required',
      };
    }

    return await this.blockchainService.createTransaction(
      body.data,
    );
  }

  @Post('status')
  @ApiOperation({
    summary:
      'Check blockchain status of a transaction',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        transaction_id: {
          type: 'string',
          example:
            '0x123456789abcdef123456789abcdef123456789abcdef',
        },
      },
      required: ['transaction_id'],
    },
  })
  async status(@Body() body: any) {
    if (!body.transaction_id) {
      return {
        success: false,
        message: 'transaction_id is required',
      };
    }

    return await this.blockchainService.getStatus(
      body.transaction_id,
    );
  }
}