import { useState } from "react";
import { getContracts } from "./utils/contracts";

function App() {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("0");
  const [status, setStatus] = useState("");

  const connectWallet = async () => {
  try {
    if (!window.ethereum) {
      alert("MetaMask not installed!");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    console.log("Connected:", accounts[0]);

    setAddress(accounts[0]);
    loadBalance(accounts[0]);

  } catch (err) {
  console.error(err);

  if (err.reason) {
    setStatus(err.reason);
  } else if (err.data?.message) {
    setStatus(err.data.message);
  } else {
    setStatus(err.message);
  }
}
};

  const loadBalance = async (addr) => {
    const { token } = await getContracts();
    const bal = await token.balanceOf(addr);
    setBalance(bal.toString());
  };

  const claimTokens = async () => {
    try {
      setStatus("Processing...");
      const { faucet } = await getContracts();
      const tx = await faucet.requestTokens();
      await tx.wait();
      setStatus("Success!");
      loadBalance(address);
    } catch (err) {
      setStatus(err.reason || "Transaction failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Token Faucet DApp 🚀</h1>

      {!address ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p><b>Address:</b> {address}</p>
          <p><b>Balance:</b> {balance}</p>

          <button onClick={claimTokens}>Claim Tokens</button>

          <p>{status}</p>
        </>
      )}
    </div>
  );
}

export default App;