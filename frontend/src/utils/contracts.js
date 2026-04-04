import { ethers } from "ethers";

const TOKEN_ADDRESS = import.meta.env.VITE_TOKEN_ADDRESS;
const FAUCET_ADDRESS = import.meta.env.VITE_FAUCET_ADDRESS;

const tokenABI = [
  "function balanceOf(address) view returns (uint256)"
];

const faucetABI = [
  "function requestTokens()",
  "function canClaim(address) view returns (bool)",
  "function remainingAllowance(address) view returns (uint256)"
];

export const getProvider = () => {
  return new ethers.BrowserProvider(window.ethereum);
};

export const getSigner = async () => {
  const provider = getProvider();
  return await provider.getSigner();
};

export const getContracts = async () => {
  const signer = await getSigner();
  return {
    token: new ethers.Contract(TOKEN_ADDRESS, tokenABI, signer),
    faucet: new ethers.Contract(FAUCET_ADDRESS, faucetABI, signer)
  };
};