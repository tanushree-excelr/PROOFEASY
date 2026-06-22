import { Injectable } from '@nestjs/common';
const { Client } = require('@mstblockchain/mst-sdk');

@Injectable()
export class BlockchainService {
  private client: any;

  constructor() {
    this.client = new Client(
      'https://testnetrpc.mstblockchain.com',
      '0x31ae8082a4c7e148e6fcbaddcc8bd458f0e56ac74ceef4f66f45559c350c4225',
    );
  }

  async createTransaction(data: string) {
    const tx = {
      to: '0x0000000000000000000000000000000000000000',
      value: '0',
      data: '0x' + Buffer.from(data).toString('hex'),
    };

    try {
      const txHash = await this.client.signer.sendTransaction(tx);

      return {
        success: true,
        transactionHash: txHash,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async getStatus(txHash: string) {
    try {
      const receipt =
        await this.client.provider.getTransactionReceipt(txHash);

      return {
        success: true,
        receipt,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async getAddress() {
    return {
      address: this.client.signer.address,
    };
  }

  async getBalance() {
    try {
      const balance = await this.client.provider.getBalance(
        this.client.signer.address,
      );

      return {
        address: this.client.signer.address,
        balance: balance.toString(),
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      };
    }
  }
}