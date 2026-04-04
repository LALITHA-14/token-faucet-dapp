const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Token Faucet", function () {
  let token, faucet, owner, user;

  beforeEach(async () => {
    [owner, user] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("YourToken");
    token = await Token.deploy();

    const Faucet = await ethers.getContractFactory("TokenFaucet");
    faucet = await Faucet.deploy(await token.getAddress());

    await token.setFaucet(await faucet.getAddress());
  });

  it("should allow claim", async () => {
    await faucet.connect(user).requestTokens();
    const balance = await token.balanceOf(user.address);
    expect(balance).to.be.gt(0);
  });

  it("should enforce cooldown", async () => {
    await faucet.connect(user).requestTokens();
    await expect(
      faucet.connect(user).requestTokens()
    ).to.be.revertedWith("Cooldown not finished");
  });

  it("should pause", async () => {
    await faucet.setPaused(true);
    await expect(
      faucet.connect(user).requestTokens()
    ).to.be.revertedWith("Faucet is paused");
  });
});