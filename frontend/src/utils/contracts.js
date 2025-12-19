import { ethers } from "ethers";
import TokenAbi from "../../artifacts/contracts/Token.sol/Token.json";
import FaucetAbi from "../../artifacts/contracts/TokenFaucet.sol/TokenFaucet.json";

const tokenAddress = import.meta.env.VITE_TOKEN_ADDRESS;
const faucetAddress = import.meta.env.VITE_FAUCET_ADDRESS;

export let provider, signer;

export async function connectWallet() {
  if (!window.ethereum) throw new Error("MetaMask not found");
  await window.ethereum.request({ method: "eth_requestAccounts" });
  provider = new ethers.BrowserProvider(window.ethereum);
  signer = await provider.getSigner();
  return signer.getAddress();
}

export function getTokenContract() {
  return new ethers.Contract(tokenAddress, TokenAbi.abi, signer);
}

export function getFaucetContract() {
  return new ethers.Contract(faucetAddress, FaucetAbi.abi, signer);
}

export async function getBalance(address) {
  const token = getTokenContract();
  return (await token.balanceOf(address)).toString();
}

export async function canClaim(address) {
  const faucet = getFaucetContract();
  return faucet.canClaim(address);
}

export async function getRemainingAllowance(address) {
  const faucet = getFaucetContract();
  return (await faucet.remainingAllowance(address)).toString();
}

export async function requestTokens() {
  const faucet = getFaucetContract();
  const tx = await faucet.requestTokens();
  await tx.wait();
  return tx.hash;
}

export function getContractAddresses() {
  return { token: tokenAddress, faucet: faucetAddress };
}
