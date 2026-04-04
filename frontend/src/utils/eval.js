import { getContracts } from "./contracts";

window.__EVAL__ = {
  connectWallet: async () => {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    return accounts[0];
  },

  requestTokens: async () => {
    const { faucet } = await getContracts();
    const tx = await faucet.requestTokens();
    const receipt = await tx.wait();
    return receipt.hash;
  },

  getBalance: async (addr) => {
    const { token } = await getContracts();
    const bal = await token.balanceOf(addr);
    return bal.toString();
  },

  canClaim: async (addr) => {
    const { faucet } = await getContracts();
    return await faucet.canClaim(addr);
  },

  getRemainingAllowance: async (addr) => {
    const { faucet } = await getContracts();
    const val = await faucet.remainingAllowance(addr);
    return val.toString();
  },

  getContractAddresses: async () => {
    return {
      token: import.meta.env.VITE_TOKEN_ADDRESS,
      faucet: import.meta.env.VITE_FAUCET_ADDRESS,
    };
  },
};