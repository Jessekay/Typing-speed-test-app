import { useState, useEffect } from "react";

export default function Input() {

  const [loading, setLoading] = useState(true);
  const [quote, setQuote] = useState(null);
  const [error, setErrorMessage] = useState("");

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
      setErrorMessage("Couldn't load a quote, try again.")
    }
    finally {
      setLoading(false);
    }
  }


  return (
    <main>
      
    </main>
  )
}