import React from "react";
import { useContext } from "react";

import { TransactionContext } from "../context/TransactionContext";
const commonStyles =
  "min-h-[70px] sm:px-0 px-2 sm:min-w-[120px] flex justify-center items-center border-[0.5px] border-gray-400 text-sm font-light text-white";

const Input = ({ placeholder, name, type, value, handleChange }) => (
  <input
    placeholder={placeholder}
    type={type}
    step="0.0001"
    value={value}
    onChange={(e) => handleChange(e, name)}
    className="my-2 w-full rounded-sm p-2 outline-none bg-transparent text-white border-none text-sm white-glassmorphism"
  />
);

export const Eth = () => {
  const {
    connectWallet,
    connectAccount,
    FormData,
    setFormData,
    handleChange,
    sendTransaction,
    AccountId,
    isLoading,
    Isconform,
    setIsconform
  } = useContext(TransactionContext);

  const handleSubmit = async (e) => {
    const { addressTo, amount, keyword, message } = FormData;
    e.preventDefault();
    if (!addressTo || !amount || !keyword || !message) {
      return alert("Please fill the required fields");
    }
    sendTransaction();
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-[#181c2f] via-[#232946] to-[#3a1c71] py-12 px-4">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-12 md:gap-20 items-center md:items-start">
        {/* Left Section: Info */}
        <div className="flex-1 flex flex-col justify-center items-start">
          <h1 className="text-4xl sm:text-6xl font-bold text-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Send crypto <br /> across the world
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-lg">
            Send and receive crypto across the world. This application makes it easy and secure to transfer your assets anywhere, anytime.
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
            <div className={`rounded-2xl ${commonStyles} flex flex-col items-center card-hover-animate`}>
              <span className="text-2xl mb-1">🔒</span>
              Reliability
            </div>
            <div className={`rounded-2xl ${commonStyles} flex flex-col items-center card-hover-animate`}>
              <span className="text-2xl mb-1">🛡️</span>
              Security
            </div>
            <div className={`rounded-2xl ${commonStyles} flex flex-col items-center card-hover-animate`}>
              <span className="text-2xl mb-1">⛓️</span>
              Blockchain
            </div>
            <div className={`rounded-2xl ${commonStyles} flex flex-col items-center card-hover-animate`}>
              <span className="text-2xl mb-1">🌐</span>
              Web3.0
            </div>
            <div className={`rounded-2xl ${commonStyles} flex flex-col items-center card-hover-animate`}>
              <span className="text-2xl mb-1">💸</span>
              Low fee
            </div>
            <div className={`rounded-2xl ${commonStyles} flex flex-col items-center card-hover-animate`}>
              <span className="text-2xl mb-1">⚡</span>
              Ethereum
            </div>
          </div>
        </div>
        {/* Right Section: Card & Form */}
        <div className="flex-1 flex flex-col items-center w-full">
          {/* Ethereum Card */}
          <div className="relative p-6 rounded-3xl mb-8 w-full max-w-xs bg-gradient-to-br from-[#6a85f1] via-[#b06ab3] to-[#f7971e] shadow-2xl backdrop-blur-md border border-white/20">
            <div className="flex flex-col items-start gap-2">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border-2 border-white/30">
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M16 2L16 30" stroke="#fff" strokeWidth="2"/><path d="M16 2L28 16L16 30L4 16L16 2Z" stroke="#fff" strokeWidth="2"/></svg>
                </div>
                <span className="text-white text-lg font-semibold">Ethereum</span>
              </div>
              <div>
                <p className="text-white text-xs opacity-70">Address</p>
                <p className="font-mono text-white text-sm break-all max-w-[180px]">{AccountId || '0x...'}</p>
              </div>
            </div>
          </div>
          {/* Transaction Form */}
          <form
            className="w-full max-w-md p-8 rounded-3xl bg-white/10 shadow-xl backdrop-blur-md flex flex-col gap-4"
            onSubmit={handleSubmit}
          >
            <Input
              placeholder="Address To"
              name="addressTo"
              type="text"
              value={FormData.addressTo}
              handleChange={handleChange}
            />
            <Input
              placeholder="Amount (ETH)"
              name="amount"
              type="number"
              value={FormData.amount}
              handleChange={handleChange}
            />
            <Input
              placeholder="Keyword (Gif)"
              name="keyword"
              type="text"
              value={FormData.keyword}
              handleChange={handleChange}
            />
            <Input
              placeholder="Enter message"
              name="message"
              type="text"
              value={FormData.message}
              handleChange={handleChange}
            />
            <div className="h-[1px] w-full bg-gradient-to-r from-blue-400 to-purple-400 my-2 opacity-40" />
            {isLoading ? (
              <button
                type="button"
                className="w-full py-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 text-white font-semibold opacity-60 cursor-not-allowed"
                disabled
              >
                Loading...
              </button>
            ) : (
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-200"
              >
                Click to send
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
