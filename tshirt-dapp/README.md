# T-Shirt Store dApp

A simple Web3 decentralized application (dApp) for selling T-shirts using Ethereum blockchain technology. Built with React frontend and Solidity smart contract.

## Features

- 🎽 Sell T-shirts at a fixed price of 0.01 ETH
- 🦊 MetaMask integration for wallet connection
- 💰 Secure payment processing through smart contracts
- 📊 Purchase tracking and transaction history
- 🎨 Modern, responsive UI with glassmorphism design

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MetaMask](https://metamask.io/) browser extension
- Access to [Remix IDE](https://remix.ethereum.org/) for contract deployment

## Project Structure

```
tshirt-dapp/
├── contracts/
│   └── TShirtStore.sol          # Solidity smart contract
├── frontend/
│   ├── public/
│   │   └── index.html          # Main HTML file
│   ├── src/
│   │   ├── components/
│   │   │   └── TShirtStore.js  # Main React component
│   │   ├── App.js              # React App component
│   │   ├── App.css             # Styling
│   │   └── index.js            # React entry point
│   └── package.json            # Dependencies
└── README.md                   # This file
```

## Smart Contract Deployment

### Step 1: Deploy using Remix IDE

1. **Open Remix IDE**: Go to [https://remix.ethereum.org/](https://remix.ethereum.org/)

2. **Create the contract file**:
   - Create a new file named `TShirtStore.sol`
   - Copy the contract code from `contracts/TShirtStore.sol`

3. **Compile the contract**:
   - Go to the "Solidity Compiler" tab
   - Select compiler version `^0.8.0`
   - Click "Compile TShirtStore.sol"

4. **Deploy the contract**:
   - Go to the "Deploy & Run Transactions" tab
   - Select "Injected Web3" as environment (MetaMask will connect)
   - Ensure you're connected to a testnet (e.g., Sepolia, Goerli)
   - Click "Deploy"
   - Confirm the transaction in MetaMask

5. **Copy the contract address**:
   - After deployment, copy the contract address from the deployed contracts section
   - You'll need this for the frontend configuration

### Step 2: Get Test ETH

For testing purposes, get test ETH from a faucet:
- **Sepolia Testnet**: [https://sepoliafaucet.com/](https://sepoliafaucet.com/)
- **Goerli Testnet**: [https://goerlifaucet.com/](https://goerlifaucet.com/)

## Frontend Setup

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

### Step 2: Configure Contract Address

1. Open `src/components/TShirtStore.js`
2. Replace the `CONTRACT_ADDRESS` constant with your deployed contract address:

```javascript
const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE";
```

### Step 3: Run the Application

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## How to Use

### For Users

1. **Connect MetaMask**:
   - Ensure MetaMask is installed and connected to the same network as the deployed contract
   - Click "Connect MetaMask" button
   - Approve the connection in MetaMask popup

2. **Buy a T-Shirt**:
   - Once connected, you'll see the product card with T-shirt details
   - Click the "Buy Now" button
   - MetaMask will open with a transaction popup
   - Confirm the transaction (it will cost 0.01 ETH + gas fees)
   - Wait for transaction confirmation

3. **Transaction Confirmation**:
   - The app will show "Product Purchased!" message upon successful transaction
   - Your purchase count will be updated
   - Transaction details will be recorded on the blockchain

### For Developers

#### Smart Contract Functions

- `buyTShirt()`: Purchase a T-shirt for 0.01 ETH
- `getPrice()`: Get the current T-shirt price
- `getPurchaseCount(address)`: Get number of purchases by an address
- `getTotalSales()`: Get total number of T-shirts sold

#### Frontend Components

- `TShirtStore.js`: Main component handling wallet connection and purchase logic
- `App.js`: Application wrapper component
- `App.css`: Styling with modern glassmorphism design

## Troubleshooting

### Common Issues

1. **"Please install MetaMask" error**:
   - Install the MetaMask browser extension
   - Refresh the page

2. **"Transaction failed" error**:
   - Check if you have sufficient ETH for transaction + gas fees
   - Ensure you're on the correct network
   - Verify the contract address is correct

3. **"Contract not deployed" warning**:
   - Make sure you've updated the `CONTRACT_ADDRESS` in `TShirtStore.js`
   - Verify the contract is deployed on the network you're connected to

4. **High gas fees**:
   - Consider using a testnet for development
   - Wait for lower network congestion

### Network Configuration

Make sure MetaMask is connected to the same network where you deployed the contract:

- **Mainnet**: Real ETH, real transactions
- **Testnets**: Free test ETH, safe for development
  - Sepolia (recommended)
  - Goerli
  - Mumbai (Polygon testnet)

## Security Considerations

- This is a demo application for educational purposes
- Always test on testnets before mainnet deployment
- Consider implementing additional security measures for production:
  - Access controls
  - Purchase limits
  - Emergency stop functionality
  - Comprehensive testing

## Technologies Used

- **Frontend**: React 18, ethers.js 6
- **Smart Contract**: Solidity ^0.8.0
- **Development**: Remix IDE
- **Wallet**: MetaMask
- **Styling**: CSS3 with glassmorphism effects

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Ensure you're using the correct network and contract address
4. Check browser console for detailed error messages

---

**Happy Shopping! 🛍️**