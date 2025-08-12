import React, { useState, useContext } from "react";
import { Navbar } from "../Navbar";
import { TransactionContext } from "../../context/TransactionContext";

const Input = ({ placeholder, name, type, value, handleChange }) => (
  <input
    placeholder={placeholder}
    type={type}
    step="0.0001"
    value={value}
    name={name}
    onChange={handleChange}
    className="my-2 w-full rounded-sm p-2 outline-none bg-transparent text-white border-none text-sm white-glassmorphism"
  />
);

export const Verification = () => {
  const [Form, setForm] = useState({ transactions: "", block: 0 });
  const [Proof, setProof] = useState();
  const [Transaction, setTransaction] = useState("");
  const {
    connectWallet,
    connectAccount,
    AccountId,
    setRoot,
    sendRoot,
    setHexProof,
    setTransactionHash,
    verify,
    ContractProof,
  } = useContext(TransactionContext);

  const handleChange = (e) => {
    setForm({ ...Form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = Form;
      const res = await fetch("http://localhost:8001/mint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      setProof(data.proof);
      setRoot(data.root.data);
      setHexProof(data.hex);
    } catch (error) {
      console.log(error);
    }
  };
  const handleTransaction = async () => {
    try {
      const body = { block: Form.block };
      const res = await fetch("http://localhost:8001/getBlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      setTransaction(data.transaction);
      setTransactionHash(data.transaction);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-[#181c2f] via-[#232946] to-[#3a1c71] py-12 px-4">
        <div className="w-full max-w-6xl flex flex-col md:flex-row gap-12 md:gap-20 items-center md:items-start">
          {/* Left Section: Info */}
          <div className="flex-1 flex flex-col justify-center items-start">
            <h1 className="text-4xl sm:text-6xl font-bold text-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Verify Transactions <br /> with Merkle Proofs
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg">
              Use this tool to verify blockchain transactions using Merkle proofs. Enter a block number, get the transaction, and mint the Merkle tree for verification.
            </p>
            {!connectAccount && (
              <button
                onClick={connectWallet}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-200 mb-8"
              >
                Connect Wallet
              </button>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full mt-4">
              <div className="rounded-2xl min-h-[70px] sm:min-w-[120px] flex flex-col justify-center items-center border-[0.5px] border-gray-400 text-sm font-light text-white card-hover-animate">
                <span className="text-2xl mb-1">🔍</span>
                Verification
              </div>
              <div className="rounded-2xl min-h-[70px] sm:min-w-[120px] flex flex-col justify-center items-center border-[0.5px] border-gray-400 text-sm font-light text-white card-hover-animate">
                <span className="text-2xl mb-1">🌲</span>
                Merkle Tree
              </div>
              <div className="rounded-2xl min-h-[70px] sm:min-w-[120px] flex flex-col justify-center items-center border-[0.5px] border-gray-400 text-sm font-light text-white card-hover-animate">
                <span className="text-2xl mb-1">🔗</span>
                Blockchain
              </div>
              <div className="rounded-2xl min-h-[70px] sm:min-w-[120px] flex flex-col justify-center items-center border-[0.5px] border-gray-400 text-sm font-light text-white card-hover-animate">
                <span className="text-2xl mb-1">🧾</span>
                Proof
              </div>
              <div className="rounded-2xl min-h-[70px] sm:min-w-[120px] flex flex-col justify-center items-center border-[0.5px] border-gray-400 text-sm font-light text-white card-hover-animate">
                <span className="text-2xl mb-1">🛡️</span>
                Security
              </div>
              <div className="rounded-2xl min-h-[70px] sm:min-w-[120px] flex flex-col justify-center items-center border-[0.5px] border-gray-400 text-sm font-light text-white card-hover-animate">
                <span className="text-2xl mb-1">⚡</span>
                Fast
              </div>
            </div>
          </div>
          {/* Right Section: Card & Form */}
          <div className="flex-1 flex flex-col items-center w-full">
            {/* Account Card */}
            <div className="relative p-6 rounded-3xl mb-8 w-full max-w-xs bg-gradient-to-br from-[#6a85f1] via-[#b06ab3] to-[#f7971e] shadow-2xl backdrop-blur-md border border-white/20">
              <div className="flex flex-col items-start gap-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border-2 border-white/30">
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="#fff" strokeWidth="2"/><path d="M10 16h12M16 10v12" stroke="#fff" strokeWidth="2"/></svg>
                  </div>
                  <span className="text-white text-lg font-semibold">Account</span>
                </div>
                <div>
                  <p className="text-white text-xs opacity-70">Address</p>
                  <p className="font-mono text-white text-sm break-all max-w-[180px]">{AccountId || '0x...'}</p>
                </div>
              </div>
            </div>
            {/* Verification Form */}
            <form
              className="w-full max-w-md p-8 rounded-3xl bg-white/10 shadow-xl backdrop-blur-md flex flex-col gap-4"
              onSubmit={handleSubmit}
            >
              <Input
                placeholder="Enter Block number"
                name="block"
                type="text"
                value={Form.block}
                handleChange={handleChange}
              />
              <button
                type="button"
                className="w-full py-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-200"
                onClick={handleTransaction}
              >
                Get Transaction Id
              </button>
              <div className="my-2 p-2 text-sm bg-gray-800 rounded-sm text-white">
                Transaction Id: {Transaction}
              </div>
              <Input
                placeholder="Copy Paste Transaction Id"
                name="transactions"
                type="text"
                value={Form.transactions}
                handleChange={handleChange}
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-200"
              >
                Mint Merkle Tree and Proof
              </button>
              <div className="text-sm text-white">Proof: {Proof ? "True" : "False"}</div>
              <div className="text-xs text-pink-300 font-light mb-2">
                Note: Please click mint to generate Merkle tree before Store
              </div>
              <button
                type="button"
                className="w-full py-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-200"
                onClick={sendRoot}
              >
                Store Merkle Root
              </button>
              {/* Uncomment for smart contract proof if needed
              <button
                type="button"
                className="w-full py-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-200"
                onClick={verify}
              >
                Smart Contract Proof
              </button>
              <div className="text-sm text-white">Proof: {ContractProof ? "False" : "True"}</div>
              */}
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
