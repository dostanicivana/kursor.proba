// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TShirtStore {
    address public owner;
    uint256 public constant TSHIRT_PRICE = 0.01 ether;
    uint256 public totalSales;
    
    event TShirtPurchased(address indexed buyer, uint256 timestamp);
    
    mapping(address => uint256) public purchases;
    
    constructor() {
        owner = msg.sender;
    }
    
    function buyTShirt() external payable {
        require(msg.value == TSHIRT_PRICE, "Incorrect payment amount. Please send exactly 0.01 ETH");
        
        purchases[msg.sender] += 1;
        totalSales += 1;
        
        emit TShirtPurchased(msg.sender, block.timestamp);
        
        // Transfer payment to owner
        payable(owner).transfer(msg.value);
    }
    
    function getPurchaseCount(address buyer) external view returns (uint256) {
        return purchases[buyer];
    }
    
    function getTotalSales() external view returns (uint256) {
        return totalSales;
    }
    
    function getPrice() external pure returns (uint256) {
        return TSHIRT_PRICE;
    }
}