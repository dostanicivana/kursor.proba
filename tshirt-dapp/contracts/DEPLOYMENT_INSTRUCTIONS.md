# Smart Contract Deployment Instructions

## Quick Deployment Guide for TShirtStore Contract

### Using Remix IDE (Recommended)

1. **Access Remix IDE**
   - Go to https://remix.ethereum.org/
   - Wait for the IDE to load completely

2. **Create New File**
   - In the file explorer (left panel), right-click on "contracts" folder
   - Select "New File"
   - Name it `TShirtStore.sol`

3. **Copy Contract Code**
   - Copy the entire content from `TShirtStore.sol` file
   - Paste it into the newly created file in Remix

4. **Compile Contract**
   - Click on the "Solidity Compiler" tab (second icon from top)
   - Ensure compiler version is set to `0.8.0` or higher
   - Click "Compile TShirtStore.sol"
   - Verify there are no compilation errors

5. **Connect MetaMask**
   - Ensure MetaMask is installed and unlocked
   - Switch to your desired network (Sepolia testnet recommended for testing)
   - Make sure you have sufficient ETH for gas fees

6. **Deploy Contract**
   - Click on "Deploy & Run Transactions" tab (third icon)
   - Select "Injected Web3" as environment
   - Confirm MetaMask connection when prompted
   - Under "Contract", ensure "TShirtStore" is selected
   - Click "Deploy" button
   - Confirm the transaction in MetaMask popup

7. **Save Contract Details**
   - After successful deployment, you'll see the contract under "Deployed Contracts"
   - **IMPORTANT**: Copy the contract address (it looks like: 0x1234...abcd)
   - Save this address - you'll need it for the frontend configuration

### Network Recommendations

#### For Testing (Recommended)
- **Sepolia Testnet**
  - Free test ETH from faucets
  - Reliable and fast
  - Well-supported by MetaMask

#### For Production
- **Ethereum Mainnet**
  - Real ETH required
  - Higher gas fees
  - Production environment

### Get Test ETH

Before deploying on testnet, get free test ETH:

- **Sepolia Faucet**: https://sepoliafaucet.com/
- **Alternative Faucet**: https://faucet.quicknode.com/ethereum/sepolia

### After Deployment

1. **Update Frontend Configuration**
   - Open `frontend/src/components/TShirtStore.js`
   - Replace `CONTRACT_ADDRESS` with your deployed address:
   ```javascript
   const CONTRACT_ADDRESS = "YOUR_ACTUAL_CONTRACT_ADDRESS";
   ```

2. **Test the Contract**
   - In Remix, expand your deployed contract
   - Try calling view functions like `getPrice()` and `getTotalSales()`
   - These should return values without requiring transactions

3. **Verify Deployment**
   - Check the contract on Etherscan:
     - Sepolia: https://sepolia.etherscan.io/
     - Mainnet: https://etherscan.io/
   - Search for your contract address

### Common Deployment Issues

1. **"Gas estimation failed" error**
   - Increase gas limit manually
   - Check if you have sufficient ETH balance

2. **"Invalid address" error**
   - Ensure you're connected to the correct network
   - Verify MetaMask is properly connected

3. **Contract not appearing**
   - Wait for transaction confirmation
   - Check transaction status on Etherscan
   - Refresh Remix IDE if needed

### Gas Optimization Tips

- Deploy on testnets first to estimate costs
- Deploy during low network congestion
- Consider Layer 2 solutions for lower fees

### Security Checklist

- ✅ Test all functions on testnet first
- ✅ Verify contract source code on Etherscan
- ✅ Keep private keys secure
- ✅ Use hardware wallet for mainnet deployment
- ✅ Double-check contract address before sharing

### Contract Verification (Optional but Recommended)

After deployment, verify your contract on Etherscan:

1. Go to Etherscan and search for your contract address
2. Click "Contract" tab, then "Verify and Publish"
3. Select "Solidity (Single file)"
4. Choose compiler version (0.8.0+)
5. Copy-paste your contract source code
6. Submit for verification

This allows users to read your contract code directly on Etherscan.