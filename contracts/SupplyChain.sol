// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SupplyChain {
    enum Status { Created, InTransit, Delivered }

    struct Item {
        uint256 id;
        string name;
        address owner;
        Status status;
    }

    mapping(uint256 => Item) public items;
    uint256 public itemCount;

    // Function to add a new product to the chain
    function createItem(string memory _name) public {
        itemCount++;
        items[itemCount] = Item(itemCount, _name, msg.sender, Status.Created);
    }

    // Function to update the shipping status
    function updateStatus(uint256 _id, Status _status) public {
        require(msg.sender == items[_id].owner, "Only the owner can update status");
        items[_id].status = _status;
    }
}