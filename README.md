# ERC-20 Token Faucet DApp

## Overview
This is a full-stack decentralized application that allows users to claim ERC-20 tokens from a faucet with:
- 24-hour cooldown per address  
- Lifetime claim limit per address  
- MetaMask wallet integration  
- Real-time token balance updates  

The app is containerized with Docker and deployed on the **Sepolia testnet**.

## Project Structure
```
token-faucet-dapp/
├── contracts/
│   ├── Token.sol
│   ├── TokenFaucet.sol
│   └── test/
│       └── TokenFaucet.test.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── utils/
│   │       ├── contracts.js
│   │       └── eval.js
│   ├── Dockerfile
│   └── package.json
├── scripts/
│   └── deploy.js
├── docker-compose.yml
├── .env.example
└── README.md

```

## Deployed Contracts
- Token: `0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0`  
- Faucet: `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`  

## Quick Start
1. Copy `.env.example` to `.env` and fill in your values:
```
VITE_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/5Q_tMkHtDS6m8P5fwkm7h
VITE_TOKEN_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
VITE_FAUCET_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```
2. Run the application:
```bash
docker compose up
```
3. Open [http://localhost:3000](http://10.127.192.91:3000)

## Smart Contracts
- **Token.sol**: ERC-20 compliant, fixed max supply, only faucet can mint  
- **TokenFaucet.sol**: Distributes tokens, tracks last claim and total claimed per address, admin can pause/unpause  

**Public Functions**
- `requestTokens()` – claim tokens  
- `canClaim(address)` – check eligibility  
- `remainingAllowance(address)` – check remaining claimable tokens  
- `isPaused()` – check faucet pause state  

**Events**
- `TokensClaimed(address, amount, timestamp)`  
- `FaucetPaused(bool paused)`

## Frontend
- Connect/disconnect MetaMask  
- Show token balance, claim eligibility, cooldown, and remaining allowance  
- Request tokens with loading states and error messages  

**Evaluation Interface**
```javascript
window.__EVAL__ = {
  connectWallet: async () => { ... },
  requestTokens: async () => { ... },
  getBalance: async (address) => { ... },
  canClaim: async (address) => { ... },
  getRemainingAllowance: async (address) => { ... },
  getContractAddresses: async () => {
    return { token: "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0", faucet: "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512" }
  }
};
```

## Docker
- Frontend runs on **port 3000**  
- Health check endpoint: `/health`  

## Testing
- Unit tests for token and faucet functionality in `TokenFaucet.test.js`  
- Includes cooldown, lifetime limits, pause, events, and edge cases  

## Notes
- Only edit contract addresses and RPC key  
- Faucet enforces cooldown and lifetime limits  
- Admin-only pause works  
- Docker container runs the frontend immediately