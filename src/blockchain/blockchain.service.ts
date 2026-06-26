import { Injectable } from '@nestjs/common';
const { Client } = require('@mstblockchain/mst-sdk');

@Injectable()
export class BlockchainService {
  private client: any;

  constructor() {
    this.client = new Client(
      process.env.RPC_URL,
      process.env.PRIVATE_KEY,
    );
  }

  async createTransaction(data: string) {
    if (!data) {
      return {
        success: false,
        message: 'Data is required',
      };
    }

    const tx = {
      to: '0x0000000000000000000000000000000000000000',
      value: '0',
      data:
        '0x' +
        Buffer.from(data).toString('hex'),
    };

    try {
      const txHash =
        await this.client.signer.sendTransaction(tx);

      return {
        success: true,
        transaction_id: txHash.hash || txHash,
        explorer_url: `https://testnet.mstscan.com/tx/${txHash.hash || txHash}`,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async getStatus(txHash: string) {
  if (!txHash) {
    return {
      success: false,
      message: 'transaction_id is required',
    };
  }

  try {
    const receipt =
      await this.client.provider.getTransactionReceipt(
        txHash,
      );

    if (!receipt) {
      return {
        blockchained: false,
        transaction_id: txHash,
        receipt: null,
      };
    }

    const cleanedReceipt = JSON.parse(
      JSON.stringify(
        receipt,
        (_, value) =>
          typeof value === 'bigint'
            ? value.toString()
            : value,
      ),
    );

    delete cleanedReceipt.blobGasUsed;
    delete cleanedReceipt.blobGasPrice;

    return {
      blockchained: true,
      transaction_id: txHash,
      receipt: cleanedReceipt,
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
      const balance =
        await this.client.provider.getBalance(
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