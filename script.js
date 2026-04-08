const quotes = [
  {
    text: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney"
  },
  {
    text: "Success is not in what you have, but who you are.",
    author: "Bo Bennett"
  },
  {
    text: "Don’t let yesterday take up too much of today.",
    author: "Will Rogers"
  },
  {
    text: "It’s not whether you get knocked down, it’s whether you get up.",
    author: "Vince Lombardi"
  },
  {
    text: "If you are working on something exciting, it will keep you motivated.",
    author: "Steve Jobs"
  },
  { text: "The future belongs to those who believe in the beauty of their dreams.",
     author: "Eleanor Roosevelt" },
  { text: "Go confidently in the direction of your dreams.", 
     author: "Henry David Thoreau" },
  { text: "Life is what happens when you're busy making other plans.",
     author: "John Lennon" },
  { text: "Your time is limited, don’t waste it living someone else’s life.",
     author: "Steve Jobs" },
  { text: "If you tell the truth, you don't have to remember anything.", 
    author: "Mark Twain" }
];


// Function to generate random quote
function newQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[randomIndex].text;
  document.getElementById("author").innerText = "— " + quotes[randomIndex].author;
}

// Show a quote on page load
window.onload = newQuote;