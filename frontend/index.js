import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.10.0/+esm";

// HTML elements
const connectBtn = document.getElementById("connectWallet");
const getTokensBtn = document.getElementById("getTokens");
const status = document.getElementById("status");
const balanceEl = document.getElementById("balance");

// Your deployed FaucetToken contract
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// Minimal ABI
const ABI = [
  "function requestTokens() public",
  "function balanceOf(address) view returns (uint256)"
];

let provider;
let signer;
let contract;

// Connect Wallet
connectBtn.addEventListener("click", async () => {
  try {
    if (!window.ethereum) {
      alert("Install MetaMask!");
      return;
    }

    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();

    const network = await provider.getNetwork();
    if (network.chainId !== 31337n) {
      alert("Switch MetaMask to Hardhat Local (31337)");
      return;
    }

    contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

    const address = await signer.getAddress();
    status.innerText = `Connected: ${address}`;
    getTokensBtn.disabled = false;

    updateBalance();

  } catch (err) {
    console.error(err);
    status.innerText = "Wallet connection failed";
  }
});

// Get Tokens
getTokensBtn.addEventListener("click", async () => {
  try {
    status.innerText = "Requesting tokens...";
    const tx = await contract.requestTokens();
    await tx.wait();
    status.innerText = "✅ Tokens received!";
    updateBalance();
  } catch (err) {
    console.error(err);
    status.innerText = "❌ Transaction failed";
  }
});

// Update Balance
async function updateBalance() {
  try {
    const address = await signer.getAddress();
    const balance = await contract.balanceOf(address);
    balanceEl.innerText = `Balance: ${ethers.formatEther(balance)} FTK`;
  } catch (err) {
    console.error(err);
  }
}
