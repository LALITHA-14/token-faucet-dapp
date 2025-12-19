import React, { useState } from "react";
import { ethers } from "ethers";
import TokenABI from './abis/Token.json';
import TokenFaucetABI from './abis/TokenFaucet.json';


const FAUCET_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
const TOKEN_ADDRESS = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

function App() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [account, setAccount] = useState(null);
  const [tokenBalance, setTokenBalance] = useState("0");
  const [message, setMessage] = useState("");

  async function connectWallet() {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
      setWalletConnected(true);
      getBalance(accounts[0]);
    } else {
      alert("MetaMask not installed");
    }
  }

  async function getBalance(user) {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const token = new ethers.Contract(TOKEN_ADDRESS, TokenAbi, provider);
    const balance = await token.balanceOf(user);
    setTokenBalance(ethers.formatEther(balance));
  }

  async function claimTokens() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const faucet = new ethers.Contract(FAUCET_ADDRESS, TokenFaucetAbi, signer);
      const tx = await faucet.requestTokens();
      setMessage("Waiting for confirmation...");
      await tx.wait();
      setMessage("Tokens claimed successfully!");
      getBalance(account);
    } catch (err) {
      setMessage(err.reason || err.message);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Faucet Token DApp</h1>
      {!walletConnected ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p>Wallet Connected: {account}</p>
          <p>Token Balance: {tokenBalance}</p>
          <button onClick={claimTokens}>Request Tokens</button>
          <p>{message}</p>
        </>
      )}
    </div>
  );
}

export default App;
