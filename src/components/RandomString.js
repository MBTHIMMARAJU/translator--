import React, { useState, useEffect, useCallback } from "react";

export default function RandomString() {
  const [string, setString] = useState("");

  const generateString = useCallback(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setString(result);
  }, []);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">🎲 Random String Generator</h2>
      <p className="text-lg mb-2">{string}</p>
      <button
        onClick={generateString}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Generate New
      </button>
    </div>
  );
}


