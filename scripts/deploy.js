const { ethers } = require("hardhat");

async function main() {
  const Token = await ethers.getContractFactory("YourToken");
  const token = await Token.deploy();
  await token.waitForDeployment();

  const tokenAddress = await token.getAddress();
  console.log("Token:", tokenAddress);

  const Faucet = await ethers.getContractFactory("TokenFaucet");
  const faucet = await Faucet.deploy(tokenAddress);
  await faucet.waitForDeployment();

  const faucetAddress = await faucet.getAddress();
  console.log("Faucet:", faucetAddress);

  await token.setFaucet(faucetAddress);
  console.log("Faucet set as minter");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});