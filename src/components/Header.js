import React, { useState } from "react";
import {
  retrievePublicKey,
  getBalance
} from "./Freighter";

const Header = () => {
  const [connected, setConnected] = useState(false);
  const [publicKey, setPublicKey] = useState("");
  const [balance, setBalance] = useState("0.00");

  const connectWallet = async () => {
    try {
      const key = await retrievePublicKey();

      if (!key) {
        alert("Wallet connection failed");
        return;
      }

      const bal = await getBalance(key);

      setPublicKey(key);
      setBalance(Number(bal).toFixed(2));
      setConnected(true);
    } catch (error) {
      console.error("Connect error:", error);
    }
  };

  return (
    <header className="w-full bg-zinc-500/90 px-8 py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-black">
          Stellar dApp
        </h1>

        <div className="flex items-center gap-5">
          {connected && (
            <>
              <div className="rounded-xl bg-zinc-300 px-6 py-3 text-xl text-black shadow-sm">
                {`${publicKey.slice(0, 4)}...${publicKey.slice(-4)}`}
              </div>

              <div className="rounded-xl bg-zinc-300 px-6 py-3 text-xl text-black shadow-sm">
                Balance: {balance} XLM
              </div>
            </>
          )}

          <button
            onClick={connectWallet}
            disabled={connected}
            className={`rounded-xl px-8 py-3 text-xl font-semibold ${
              connected
                ? "bg-green-700 text-gray-300 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {connected ? "Connected" : "Connect Wallet"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;