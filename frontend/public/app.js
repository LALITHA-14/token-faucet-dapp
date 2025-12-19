// ===== Faucet Contract info =====
const faucetAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; // your deployed TokenFaucet
const faucetABI = [
  "function requestTokens() external",
  "function canClaim(address user) view returns (bool)",
  "function remainingAllowance(address user) view returns (uint256)"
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
    statusP.innerText = "Ready to claim tokens!";
  } catch (err) {
    console.error(err);
    statusP.innerText = "Wallet connection failed: " + err.message;
  }
};

// ===== Get Tokens =====
getTokensBtn.onclick = async () => {
  try {
    const user = await signer.getAddress();
    const canClaim = await faucetContract.canClaim(user);

    if (!canClaim) {
      const remaining = await faucetContract.remainingAllowance(user);
      if (remaining === 0) {
        statusP.innerText = "Lifetime limit reached!";
      } else {
        statusP.innerText = "Cooldown active. Try later!";
      }
      return;
    }

    const tx = await faucetContract.requestTokens();
    statusP.innerText = "Transaction sent... waiting for confirmation";

    await tx.wait();
    statusP.innerText = "Tokens claimed successfully!";
  } catch (err) {
    console.error(err);
    statusP.innerText = "Transaction failed: " + (err.reason || err.message);
  }
};
