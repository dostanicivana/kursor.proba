import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

// Contract ABI for the TShirtStore contract
const CONTRACT_ABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "buyer",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      }
    ],
    "name": "TShirtPurchased",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "buyTShirt",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getPrice",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "pure",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "buyer",
        "type": "address"
      }
    ],
    "name": "getPurchaseCount",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getTotalSales",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "name": "purchases",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalSales",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "TSHIRT_PRICE",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

// You'll need to replace this with your actual deployed contract address
const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // Replace with actual address

function TShirtStore() {
  const [account, setAccount] = useState('');
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [purchaseCount, setPurchaseCount] = useState(0);

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window.ethereum !== 'undefined';
  };

  // Connect to MetaMask
  const connectWallet = async () => {
    if (!isMetaMaskInstalled()) {
      setStatus('Please install MetaMask to use this dApp');
      return;
    }

    try {
      setLoading(true);
      
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      if (accounts.length > 0) {
        const ethersProvider = new ethers.BrowserProvider(window.ethereum);
        const signer = await ethersProvider.getSigner();
        const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

        setAccount(accounts[0]);
        setProvider(ethersProvider);
        setContract(contractInstance);
        setStatus('Wallet connected successfully!');

        // Get user's purchase count
        if (CONTRACT_ADDRESS !== "0x0000000000000000000000000000000000000000") {
          try {
            const count = await contractInstance.getPurchaseCount(accounts[0]);
            setPurchaseCount(Number(count));
          } catch (error) {
            console.log('Could not fetch purchase count:', error);
          }
        }
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      setStatus('Error connecting wallet: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Buy T-Shirt function
  const buyTShirt = async () => {
    if (!contract) {
      setStatus('Please connect your wallet first');
      return;
    }

    if (CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
      setStatus('Please deploy the contract and update the CONTRACT_ADDRESS in the code');
      return;
    }

    try {
      setLoading(true);
      setStatus('Preparing transaction...');

      // Call the buyTShirt function with 0.01 ETH
      const tx = await contract.buyTShirt({
        value: ethers.parseEther("0.01")
      });

      setStatus('Transaction submitted! Waiting for confirmation...');
      
      // Wait for transaction to be mined
      const receipt = await tx.wait();
      
      if (receipt.status === 1) {
        setStatus('🎉 Product Purchased! Transaction confirmed!');
        // Update purchase count
        const count = await contract.getPurchaseCount(account);
        setPurchaseCount(Number(count));
      } else {
        setStatus('Transaction failed');
      }
    } catch (error) {
      console.error('Error buying T-shirt:', error);
      if (error.code === 4001) {
        setStatus('Transaction rejected by user');
      } else if (error.message.includes('insufficient funds')) {
        setStatus('Insufficient funds to complete the transaction');
      } else {
        setStatus('Error: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          // Reset purchase count for new account
          setPurchaseCount(0);
        } else {
          setAccount('');
          setContract(null);
          setProvider(null);
          setPurchaseCount(0);
        }
      });

      window.ethereum.on('chainChanged', () => {
        // Reload the page when chain changes
        window.location.reload();
      });
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged');
        window.ethereum.removeAllListeners('chainChanged');
      }
    };
  }, []);

  const getStatusClass = () => {
    if (status.includes('Error') || status.includes('failed') || status.includes('rejected')) {
      return 'status-error';
    } else if (status.includes('Purchased') || status.includes('confirmed') || status.includes('connected')) {
      return 'status-success';
    } else if (loading || status.includes('Preparing') || status.includes('Waiting')) {
      return 'status-loading';
    }
    return '';
  };

  return (
    <div className="store-container">
      {!account ? (
        <div>
          <h2>Connect Your Wallet</h2>
          <p>Connect your MetaMask wallet to buy T-shirts with ETH</p>
          <button 
            className="connect-wallet-button" 
            onClick={connectWallet}
            disabled={loading}
          >
            {loading ? 'Connecting...' : 'Connect MetaMask'}
          </button>
          {!isMetaMaskInstalled() && (
            <p style={{ color: '#FF6B6B', marginTop: '10px' }}>
              MetaMask not detected. Please install MetaMask to continue.
            </p>
          )}
        </div>
      ) : (
        <div>
          <div className="wallet-info">
            <p><strong>Connected Wallet:</strong></p>
            <p className="wallet-address">{account}</p>
            {purchaseCount > 0 && (
              <p>T-Shirts Purchased: {purchaseCount}</p>
            )}
          </div>

          <div className="product-card">
            <h2 className="product-title">Premium T-Shirt</h2>
            <p className="product-price">0.01 ETH</p>
            <p className="product-description">
              High-quality, comfortable t-shirt made from 100% organic cotton. 
              Perfect for everyday wear or special occasions. 
              Purchase securely using blockchain technology!
            </p>
            
            <button 
              className="buy-button" 
              onClick={buyTShirt}
              disabled={loading || CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000"}
            >
              {loading ? 'Processing...' : 'Buy Now'}
            </button>

            {CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000" && (
              <p style={{ color: '#FF6B6B', marginTop: '15px', fontSize: '0.9rem' }}>
                ⚠️ Contract not deployed yet. Please deploy the contract and update the address.
              </p>
            )}
          </div>

          {status && (
            <div className={`status-message ${getStatusClass()}`}>
              {status}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TShirtStore;