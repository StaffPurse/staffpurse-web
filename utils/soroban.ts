import {
  Account,
  Contract,
  Keypair,
  Networks,
  SorobanRpc,
  TransactionBuilder,
  nativeToScVal,
} from '@stellar/stellar-sdk';

const RPC_URL = process.env.NEXT_PUBLIC_STELLAR_RPC_URL || 'https://soroban-testnet.stellar.org';
const CONTRACT_ID = process.env.NEXT_PUBLIC_CONTRACT_ID;
const NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || 'testnet';

const NETWORK_PASSPHRASE = NETWORK === 'public' ? Networks.PUBLIC : Networks.TESTNET;

export function isChainConfigured(): boolean {
  return Boolean(CONTRACT_ID);
}

export function anchoredContractId(): string | null {
  return CONTRACT_ID ?? null;
}

/**
 * Reads the root anchored for a batch date straight from the contract.
 *
 * The contract keys batches by an 8 character Symbol, so a YYYY-MM-DD date is
 * sent without its hyphens. Returns null when the contract holds no root for
 * that date.
 */
export async function readDailyRoot(batchDate: string): Promise<string | null> {
  if (!CONTRACT_ID) {
    throw new Error('NEXT_PUBLIC_CONTRACT_ID is not set, so no anchored root can be read');
  }

  const server = new SorobanRpc.Server(RPC_URL);
  const contract = new Contract(CONTRACT_ID);

  const source = new Account(Keypair.random().publicKey(), '0');
  const transaction = new TransactionBuilder(source, {
    fee: '100',
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(
      contract.call('get_root', nativeToScVal(batchDate.replace(/-/g, ''), { type: 'symbol' })),
    )
    .setTimeout(30)
    .build();

  const simulation = await server.simulateTransaction(transaction);
  if (!SorobanRpc.Api.isSimulationSuccess(simulation) || !simulation.result) {
    return null;
  }

  const retval = simulation.result.retval;
  if (retval.switch().name !== 'scvBytes') {
    return null;
  }

  return Array.from(retval.bytes())
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}
