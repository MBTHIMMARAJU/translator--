import React, { useState } from "react";
import axios from "axios";
export default function Translator() {
  const [input, setInput] = useState("");
  const [translated, setTranslated] = useState("");
  const [lang, setLang] = useState("es"); // default Spanish

  const translateText = async () => {
    try {
      const res = await axios.post("https://libretranslate.de/translate", {
        q: input,
        source: "en",
        target: lang,
        format: "text",
      });
      setTranslated(res.data.translatedText);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Translation error:", err);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">🌍 Text Translator</h2>
      <textarea
        className="w-full border p-2 rounded"
        placeholder="Type in English..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <select
        className="mt-2 p-2 border rounded"
        value={lang}
        onChange={(e) => setLang(e.target.value)}
      >
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="hi">Hindi</option>
        <option value="de">German</option>
        <option value="ar">Arabic</option>
        <option value="ru">Russian</option>
        <option value="zh">Chinese</option>
      </select>
      <button
        onClick={translateText}
        className="ml-2 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Translate
      </button>
      <p className="mt-4 font-semibold">Result: {translated}</p>
    </div>
  );
}


