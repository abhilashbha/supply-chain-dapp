export const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
export const contractABI = [
  "function createItem(string memory _name) public",
  "function itemCount() public view returns (uint256)",
  "function items(uint256) public view returns (uint256 id, string name, address owner, uint8 status)"
];