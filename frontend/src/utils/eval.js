import * as contracts from "./contracts";

window.__EVAL__ = {
  connectWallet: async () => await contracts.connectWallet(),
  requestTokens: async () => await contracts.requestTokens(),
  getBalance: async (address) => await contracts.getBalance(address),
  canClaim: async (address) => await contracts.canClaim(address),
  getRemainingAllowance: async (address) => await contracts.getRemainingAllowance(address),
  getContractAddresses: () => contracts.getContractAddresses(),
};
