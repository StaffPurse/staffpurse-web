const NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || 'testnet';

const EXPLORER_BASE = `https://stellar.expert/explorer/${NETWORK}`;

/**
 * Transaction and contract links live at different paths under the same explorer,
 * so both are derived from the network rather than from one configurable base URL
 * that could only suit one of them.
 */
export const getExplorerTxUrl = (txHash: string): string => `${EXPLORER_BASE}/tx/${txHash}`;

export const getExplorerContractUrl = (contractId: string): string =>
  `${EXPLORER_BASE}/contract/${contractId}`;
