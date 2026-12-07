import { useState, useEffect } from "react";

export default function Typing() {

  const [loading, setLoading] = useState(true);
  const [quote, setQuote] = useState(null);
  const [error, setErrorMessage] = useState("");
  const [text, setText] = useState("");

  async function getQuote() {
    setLoading(true);
    setErrorMessage("")

    try {
      const res = await fetch('https://dummyjson.com/quotes/random')
      if (!res.ok) {
        throw new Error;
      }
       const data = await res.json()
       setQuote(data);
    } catch (error) {
      console.log("Failed", error.message);
      setErrorMessage("Couldn't load a quote. Try again.")
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getQuote();
  }, [])

  if (loading)
    return (
      <p>Loading...</p>
    )

  if (error)
    return (
      <>
        <p>{error}</p>
        <div>
          <button onClick={getQuote}>Retry</button>
        </div>
      </>
    )

    const handleOnChange = (e) => (setText(e.target.value))

    let count = 0;

    for (const word of text.split(" ")) {
      if (word !== "") count++;
    }



    return (
      <>
        <p>{quote.quote.split("").map((char, i) => {
            let className = "text-gray-600";
            if (i < text.length) {
              className = text[i] === char ? "text-green-400" : "text-red-600"
            }
            return (
              <span key={i} className={className}>{char}</span>
            )
        })}</p>
        <p>{quote.author}</p>

        <input 
          type="text"
          value={text}
          onChange={handleOnChange}
          />
          <p>WPM: {count}</p>
      </>
    )
}