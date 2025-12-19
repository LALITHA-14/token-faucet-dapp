import hre from "hardhat";

async function main() {
    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying contracts with account:", deployer.address);

    // Deploy TokenFaucet first
    const FaucetFactory = await hre.ethers.getContractFactory("TokenFaucet");
    const faucet = await FaucetFactory.deploy();
    await faucet.waitForDeployment();
    console.log("TokenFaucet deployed to:", faucet.target);

    // Deploy Token
    const TokenFactory = await hre.ethers.getContractFactory("Token");
    const token = await TokenFactory.deploy(faucet.target);
    await token.waitForDeployment();
    console.log("Token deployed to:", token.target);

    // Set token in faucet
    const tx = await faucet.setToken(token.target);
    await tx.wait();
    console.log("Token linked to Faucet");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
});
