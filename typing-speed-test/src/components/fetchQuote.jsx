import { useState, useEffect } from "react";

export default function Typing() {

  const [loading, setLoading] = useState(true);
  const [quote, setQuote] = useState(null);
  const [error, setErrorMessage] = useState("");
  const [text, setText] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);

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

  useEffect(() => {
    if(isRunning !== false) return

    const id = setInterval(() => {
      setTimeLeft((t) => t-1)
    }, 1000)
    return () => clearInterval(id)
  }, [isRunning])

  useEffect(() => {
    if (timeLeft === 0) setIsRunning(false)
  }, [timeLeft])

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
    const isFinished = timeLeft === 0;

    const handleOnChange = (e) => {
      if(isFinished) return;
      if(!isRunning) setIsRunning(true);
      setText(e.target.value);
    };

    const correctChars = text.split("").filter((char, i) => char === quote.quote[i]).length;

    const accuracy = text.length === 0 ? 100 : Math.round((correctChars / text.length) * 100);
    const minutesElapsed = (60 - timeLeft) / 60;
    const wpm = minutesElapsed === 0 ? 0 : Math.round(correctChars / 5 / minutesElapsed);

    return (
      <>
        <p>{quote.quote.split("").map((char, i) => {
            let className = "text-gray-600";
            
            if (i < text.length) {
              className = text[i] === char ? "text-green-400" : "text-red-600";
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
          disabled={isFinished}
          maxLength={quote.quote.length}
          />
          <p>WPM: {wpm}</p>
          <p>Accuracy: {accuracy}%</p>
          {isFinished && <button onClick={getQuote}>Retry</button>}
      </>
    );
}