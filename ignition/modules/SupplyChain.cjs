const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("SupplyChainModule", (m) => {
  // This line creates the deployment "future"
  const supplyChain = m.contract("SupplyChain");

  // You MUST return it inside curly braces
  return { supplyChain };
});