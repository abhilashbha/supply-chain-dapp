const { expect } = require("chai");

describe("SupplyChain", function () {
  it("Should create a new item and assign the correct owner", async function () {
    const SupplyChain = await ethers.getContractFactory("SupplyChain");
    const supplyChain = await SupplyChain.deploy();

    await supplyChain.createItem("Laptop");
    const item = await supplyChain.items(1);

    expect(item.name).to.equal("Laptop");
    expect(item.id).to.equal(1);
  });
});