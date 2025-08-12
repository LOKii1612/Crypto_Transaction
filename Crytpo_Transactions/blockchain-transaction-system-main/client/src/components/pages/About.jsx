import React from 'react'
import { Navbar } from '../Navbar'

export const About = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-[#181c2f] via-[#232946] to-[#3a1c71] py-12 px-4">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
            About EasyCrypto
          </h1>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl">
            <b>EasyCrypto</b> is an innovative blockchain platform that empowers users to send, receive, and verify cryptocurrency transactions securely and seamlessly across the globe. Leveraging advanced cryptography and Merkle proofs, our system ensures transparency, reliability, and trust in every transaction. Whether you're a blockchain enthusiast or a newcomer, AlgoWizards makes Web3 accessible, intuitive, and secure for everyone.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full mt-6">
            <div className="rounded-2xl p-6 bg-white/10 shadow-xl backdrop-blur-md flex flex-col items-center card-hover-animate">
              <span className="text-3xl mb-2">🔒</span>
              <h3 className="text-xl font-semibold text-white mb-2">Security First</h3>
              <p className="text-gray-300 text-sm">All transactions are protected by state-of-the-art cryptography and smart contract verification.</p>
            </div>
            <div className="rounded-2xl p-6 bg-white/10 shadow-xl backdrop-blur-md flex flex-col items-center card-hover-animate">
              <span className="text-3xl mb-2">⚡</span>
              <h3 className="text-xl font-semibold text-white mb-2">Fast & Low Fees</h3>
              <p className="text-gray-300 text-sm">Experience lightning-fast transfers with minimal transaction costs, powered by efficient blockchain technology.</p>
            </div>
            <div className="rounded-2xl p-6 bg-white/10 shadow-xl backdrop-blur-md flex flex-col items-center card-hover-animate">
              <span className="text-3xl mb-2">🌍</span>
              <h3 className="text-xl font-semibold text-white mb-2">Global & Inclusive</h3>
              <p className="text-gray-300 text-sm">Send and verify crypto anywhere in the world, making blockchain accessible to everyone, everywhere.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
