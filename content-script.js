function kill() {
  // Stop all page loading and clear the page
  window.stop();
  document.documentElement.innerHTML = MotivationPage();
}

function isShortsPage() {
  return (
    window.location.hostname.includes("youtube") &&
    window.location.pathname.startsWith("/shorts")
  );
}

function isTwitterPage() {
  return window.location.hostname === "x.com";
}

function isFacebookPage() {
  return window.location.hostname.includes("facebook");
}

function isInstagramPage() {
  return window.location.hostname.includes("instagram");
}

function isXHamsterPage() {
  return window.location.hostname.includes("xhamster");
}

function isXNXXPage() {
  return window.location.hostname.includes("xnxx");
}

function isXVideosPage() {
  return window.location.hostname.includes("xvideos");
}

async function init() {
  console.log("Checking for time-wasting pages...");

  const checks = [
    isShortsPage,
    isTwitterPage,
    isFacebookPage,
    isInstagramPage,
    isXHamsterPage,
    isXNXXPage,
    isXVideosPage,
  ];

  // Check every 5 seconds until one of the checks returns true
  while (!checks.some((check) => check())) {
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }

  // Kill the page if any of the checks return true
  kill();
}

init();

function MotivationPage() {
  const quotes = [
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
    },
    {
      text: "Discipline is choosing between what you want now and what you want most.",
      author: "Abraham Lincoln",
    },
    {
      text: "You will never always be motivated. You have to learn to be disciplined.",
      author: "Unknown",
    },
    {
      text: "The secret of getting ahead is getting started.",
      author: "Mark Twain",
    },
    {
      text: "Don't count the days, make the days count.",
      author: "Muhammad Ali",
    },
    {
      text: "Hard choices, easy life. Easy choices, hard life.",
      author: "Jerzy Gregorek",
    },
    {
      text: "Your future self is watching you right now through memories.",
      author: "Unknown",
    },
    { text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
    { text: "What we do today is what matters most.", author: "Buddha" },
    { text: "Be stronger than your excuses.", author: "Unknown" },
  ];

  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return `
<head>
  <title>Stay Focused</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      height: 100%;
      width: 100%;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0f0f0f;
      color: #e0e0e0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .container {
      text-align: center;
      padding: 2rem;
      animation: fadeIn 0.6s ease-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .icon {
      font-size: 3rem;
      margin-bottom: 1.5rem;
    }
    .heading {
      font-size: 1.75rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 2rem;
      letter-spacing: -0.02em;
    }
    .quote {
      font-size: 1.25rem;
      font-style: italic;
      line-height: 1.6;
      color: #a0a0a0;
      margin-bottom: 0.75rem;
    }
    .author {
      font-size: 0.9rem;
      color: #666;
      margin-bottom: 2.5rem;
    }
    .back-btn {
      display: inline-block;
      padding: 0.7rem 1.8rem;
      border: 1px solid #333;
      border-radius: 8px;
      color: #888;
      font-size: 0.85rem;
      text-decoration: none;
      cursor: pointer;
      background: transparent;
      transition: all 0.2s;
    }
    .back-btn:hover {
      border-color: #555;
      color: #bbb;
    }
  </style>
</head>
<body>
  <div class="container">
  <script>
    function exit() {
      window.location.href = "about:blank";
      window.close();
    }
  </script>
  <div class="icon">🛡️</div>
    <div class="heading">This page was blocked to keep you focused.</div>
    <div class="quote">"${quote.text}"</div>
    <div class="author">— ${quote.author}</div>
    <button class="back-btn" onclick="exit()">Exit</button>
  </div>
</body>
  `;
}
