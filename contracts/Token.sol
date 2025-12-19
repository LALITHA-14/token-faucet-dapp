// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract Token is ERC20 {
    uint256 public constant MAX_SUPPLY = 1_000_000 * 10**18;
    address public faucet;

    constructor(address _faucet) ERC20("FaucetToken", "FTK") {
        faucet = _faucet;
    }

    modifier onlyFaucet() {
        require(msg.sender == faucet, "Only faucet can mint");
        _;
    }

    function mint(address to, uint256 amount) external onlyFaucet {
        require(totalSupply() + amount <= MAX_SUPPLY, "Exceeds max supply");
        _mint(to, amount);
    }
}
