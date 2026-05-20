import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { contractAddress, contractABI } from './contractInfo';

function App() {
  const [productName, setProductName] = useState('');
  const [status, setStatus] = useState('');
  const [items, setItems] = useState([]);

  const loadItems = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(contractAddress, contractABI, provider);
      
      const count = await contract.itemCount();
      const loadedItems = [];
      
      for (let i = 1; i <= count; i++) {
        const item = await contract.items(i);
        // Debugging tip: console.log(item) will show you the exact names in your browser console
        loadedItems.push(item);
      }
      setItems(loadedItems);
    } catch (error) {
      console.error("Error loading items:", error);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleRegister = async () => {
    try {
      setStatus("Mining... please wait");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, contractABI, signer);
      
      // This automatically uses YOUR address as the manufacturer
      const tx = await contract.createItem(productName);
      await tx.wait();
      
      setStatus(`Success! Item "${productName}" added.`);
      setProductName('');
      loadItems(); 
    } catch (error) {
      setStatus("Error: " + error.message);
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h2>Supply Chain Transparency Portal</h2>
      <input 
        value={productName} 
        onChange={(e) => setProductName(e.target.value)} 
        placeholder="Enter Product Name" 
      />
      <button onClick={handleRegister}>Register Product</button>
      <p><strong>Status:</strong> {status}</p>

      <hr />
      <h3>Registered Products</h3>
      <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead style={{ backgroundColor: '#f2f2f2' }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Manufacturer Address</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{item.id ? item.id.toString() : index + 1}</td>
              <td>{item.name}</td>
              <td style={{ fontSize: '11px', fontFamily: 'monospace' }}>
                {/* This line looks for the address in the common places Solidity stores it */}
                {item.manufacturer || item[2] || "Address Not Found"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;