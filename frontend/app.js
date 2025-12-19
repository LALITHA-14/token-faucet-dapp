// ===== Faucet Contract info =====
const faucetAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; 
const faucetABI = [
  "function requestTokens() external"
];

// ===== Elements =====
const connectBtn = document.getElementById("connectBtn");
const getTokensBtn = document.getElementById("getTokensBtn");
const walletAddressP = document.getElementById("walletAddress");
const statusP = document.getElementById("status");

let provider;
let signer;
let faucetContract;

// ===== Connect Wallet =====
connectBtn.onclick = async () => {
  try {
    if (!window.ethereum) {
      alert("Install MetaMask!");
      return;
    }

    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();

    const address = await signer.getAddress();
    walletAddressP.innerText = "Wallet Connected: " + address;

    faucetContract = new ethers.Contract(faucetAddress, faucetABI, signer);

    getTokensBtn.disabled = false;
    statusP.innerText = "Click 'Get Tokens'";
  } catch (err) {
    statusP.innerText = "Wallet connection failed";
  }
};

// ===== Get Tokens =====
getTokensBtn.onclick = async () => {
  try {
    const tx = await faucetContract.requestTokens();
    statusP.innerText = "Transaction sent...";

    await tx.wait(); // Hardhat auto-mines
    statusP.innerText = "✅ Tokens claimed successfully!";
  } catch (err) {
    statusP.innerText = "❌ Transaction failed";
    console.error(err);
  }
};
