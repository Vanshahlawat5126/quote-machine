import { useState } from "react";
import quotes from "./quotes";
import "./App.css";

function getRandomQuote(current) {
  let random;
  do {
    random = Math.floor(Math.random() * quotes.length);
  } while (quotes[random].text === current.text);
  return quotes[random];
}

export default function App() {
  const [quote, setQuote] = useState(quotes[0]);
  const [color, setColor] = useState("#16a34a");

  const colors = [
    "#16a34a", "#2563eb", "#9333ea",
    "#dc2626", "#ea580c", "#0891b2"
  ];

  function handleNewQuote() {
    const newColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(newColor);
    setQuote(getRandomQuote(quote));
  }

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${quote.text}" - ${quote.author}`)}`;

  return (
    <div className="wrapper" style={{ backgroundColor: color }}>
      <div id="quote-box">

        <p id="text" style={{ color }}>
          "{quote.text}"
        </p>

        <p id="author" style={{ color }}>
          — {quote.author}
        </p>

        <div className="buttons">
          <a
            id="tweet-quote"
            href={tweetUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: color }}
          >
            Tweet
          </a>

          <button
            id="new-quote"
            onClick={handleNewQuote}
            style={{ backgroundColor: color }}
          >
            New Quote
          </button>
        </div>

      </div>
    </div>
  );
}