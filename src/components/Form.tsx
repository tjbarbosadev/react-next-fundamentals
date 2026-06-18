import { useState } from "react";

export default function Form() {
  const [input, setInput] = useState("");

  function updateInput(e: React.ChangeEvent<HTMLInputElement>) {
    setInput(e.target.value);
  }

  return (
    <div className="">
      <input
        type="text"
        value={input}
        onChange={updateInput}
        className="w-full rounded border border-gray-300 p-2"
        placeholder="Type something..."
      />
      {input && <p className="mt-2 text-gray-700">You typed: {input}</p>}
    </div>
  );
}
