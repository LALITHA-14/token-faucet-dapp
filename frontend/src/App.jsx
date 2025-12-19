import React, { useState, useEffect } from "react";
import * as evalFunctions from "./utils/eval";

export default function App() {
  const [address, setAddress] = useState(null);
  const [balance, setBalance] = useState("0");
  const [canClaim, setCanClaim] = useState(false);
  const [remaining, setRemaining] = useState("0");
  const [loading, setLoading] = useState(false);

  const connectWallet = async () => {
    try {
      const addr = await evalFunctions.window.__EVAL__.connectWallet();
      setAddress(addr);
      refreshData(addr);
    } catch (err) {
      alert(err.message);
    }
  };

  const refreshData = async (addr) => {
    const bal = await evalFunctions.window.__EVAL__.getBalance(addr);
    const claimable = await evalFunctions.window.__EVAL__.canClaim(addr);
    const rem = await evalFunctions.window.__EVAL__.getRemainingAllowance(addr);
    setBalance(bal);
    setCanClaim(claimable);
    setRemaining(rem);
  };

  const claimTokens = async () => {
    setLoading(true);
    try {
      await evalFunctions.window.__EVAL__.requestTokens();
      await refreshData(address);
      alert("Tokens claimed!");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Faucet DApp</h1>
      {!address ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p>Address: {address}</p>
          <p>Balance: {balance}</p>
          <p>Remaining allowance: {remaining}</p>
          <button onClick={claimTokens} disabled={!canClaim || loading}>
            {loading ? "Processing..." : "Claim Tokens"}
          </button>
        </>
      )}
    </div>
  );
}
