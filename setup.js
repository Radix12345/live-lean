const fs = require('fs');
const path = require('path');

// The code for App.jsx - nested backticks and dollar signs are now properly escaped
const appJsxContent = `
import React, { useState } from 'react';
import { Shuffle, Quote, Zap, Copy, Check, Sparkles, Trophy } from 'lucide-react';

const quotesData = [
  {
    text: "Success is something is you attract by the person you become.",
    author: "Jim Rohn",
    title: "Business Philosopher",
    day: "Daily"
  },
  {
    text: "You can be anything you want to be, if only you believe with sufficient conviction and act in accordance with your faith; for whatever the mind can conceive and believe, the mind can achieve.",
    author: "Napoleon Hill",
    title: "Best selling author",
    day: "1"
  },
  {
    text: "Abs are made in the kitchen.",
    author: "Original Unknown",
    title: "(but I say it all the time ;)",
    day: "1"
  },
  {
    text: "Nothing changes until you do.",
    author: "Unknown",
    title: "",
    day: "1"
  },
  {
    text: "The doctor of the future will give no medicine, but instead will interest his patients in the care of human frame, in diet, and in the cause and prevention of disease.",
    author: "Thomas Edison",
    title: "",
    day: "2"
  },
  {
    text: "I fear not the man who has practiced 10,000 kicks once, but I fear the man who has practiced one kick 10,000 times.",
    author: "Bruce Lee",
    title: "",
    day: "2"
  },
  {
    text: "When you know clearly what you want, you'll wake up every morning excited about life.",
    author: "Mark Victor Hansen",
    title: "Best selling author",
    day: "3"
  },
  {
    text: "Your Body. Your Temple.",
    author: "Brad Gouthro",
    title: "",
    day: "3"
  },
  {
    text: "Sweat once a day to regenerate your skin.",
    author: "Lululemon",
    title: "Clothing Store",
    day: "5"
  },
  {
    text: "Success trains. Failure complains.",
    author: "Unknown",
    title: "",
    day: "6"
  },
  {
    text: "Strong is the new skinny.",
    author: "Unknown",
    title: "",
    day: "6"
  },
  {
    text: "Don't quit. Suffer now and live the rest of your life as a champion.",
    author: "Muhammed Ali",
    title: "",
    day: "6"
  },
  {
    text: "If it doesn't challenge you. It doesn't change you.",
    author: "Unknown",
    title: "",
    day: "Daily"
  },
  {
    text: "Sweat is fat crying.",
    author: "Unknown",
    title: "",
    day: "Daily"
  },
  {
    text: "To have the results only 5% get, do what only 5% have the guts to do.",
    author: "Robin Sharma",
    title: "Author",
    day: "Daily"
  },
  {
    text: "Let food be thy medicine and let thy medicine be food.",
    author: "Hippocrates",
    title: "Ancient Greek Physician",
    day: "Daily"
  },
  {
    text: "Everything you want is just outside your comfort zone.",
    author: "Robert Allen",
    title: "Author",
    day: "Daily"
  }
];

export default function App() {
  const [currentQuote, setCurrentQuote] = useState(quotesData[0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [copied, setCopied] = useState(false);

  const getRandomQuote = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * quotesData.length);
      setCurrentQuote(quotesData[randomIndex]);
      setIsAnimating(false);
      setCopied(false);
    }, 300);
  };

  const copyToClipboard = () => {
    const textToCopy = \`"\${currentQuote.text}" - \${currentQuote.author}\`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 sm:p-8 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Dynamic Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-amber-500/5 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full opacity-50"></div>
      </div>

      {/* App Header */}
      <div className="mb-8 text-center relative z-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Trophy size={14} className="text-amber-500" />
          <h1 className="text-[10px] font-black tracking-[0.4em] text-zinc-500 uppercase">Live Lean Elite</h1>
        </div>
      </div>

      {/* Quote Card */}
      <div className={\`relative w-full max-w-md aspect-[3/4] bg-zinc-900 shadow-2xl rounded-3xl p-10 flex flex-col items-center justify-between border border-zinc-800 transition-all duration-300 transform \${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}\`}>
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"></div>

        <div className="w-full text-center z-10">
          <p className="text-[10px] font-bold tracking-[0.2em] text-amber-500">SESSION #\${currentQuote.day || "ELITE"}</p>
          <div className="h-px w-8 bg-zinc-800 mx-auto my-3"></div>
        </div>

        <div className="flex-grow flex flex-col items-center justify-center text-center px-2 z-10">
          <div className="mb-6 text-amber-500/20">
            <Quote size={48} fill="currentColor" strokeWidth={0} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100 leading-tight mb-8 tracking-tight">
            {currentQuote.text}
          </h2>
          <div className="flex items-center gap-2 py-1 px-3 bg-zinc-800/50 rounded-full border border-zinc-700/50">
             <Sparkles size={12} className="text-amber-500" />
             <p className="text-[9px] font-bold tracking-[0.2em] text-zinc-400 uppercase">Ignite Your Potential</p>
          </div>
        </div>

        <div className="w-full text-center mt-6 z-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent mb-6"></div>
          <p className="text-xl font-bold text-zinc-100 tracking-tight">{currentQuote.author}</p>
          {currentQuote.title && (
            <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mt-1">
              {currentQuote.title}
            </p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-12 flex flex-col items-center gap-6 relative z-10">
        <button
          onClick={getRandomQuote}
          className="group relative flex items-center gap-3 bg-white text-black px-10 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-amber-500 hover:text-white transition-all active:scale-95 shadow-xl"
        >
          <Zap size={16} fill="currentColor" className="group-hover:animate-bounce" />
          Get Inspired
        </button>
        
        <button
          onClick={copyToClipboard}
          className="flex items-center justify-center gap-2 text-zinc-500 hover:text-amber-500 transition-all text-[10px] font-bold uppercase tracking-widest"
        >
          {copied ? (
            <><Check size={14} className="text-green-500" /> Copied Success</>
          ) : (
            <><Copy size={14} /> Share Energy</>
          )}
        </button>
      </div>

      <div className="mt-16 text-center">
        <p className="text-[9px] font-black tracking-[0.5em] text-zinc-700 uppercase">Live Lean Success</p>
        <p className="text-[10px] text-zinc-600 mt-2 font-medium italic">BradGouthroFitness.com</p>
      </div>
    </div>
  );
}
`;

const files = {
  'package.json': JSON.stringify({
    name: "live-lean-quotes",
    private: true,
    version: "0.1.0",
    type: "module",
    scripts: {
      dev: "vite",
      build: "vite build",
      preview: "vite preview"
    },
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "lucide-react": "^0.284.0"
    },
    devDependencies: {
      "@types/react": "^18.2.0",
      "@types/react-dom": "^18.2.0",
      "@vitejs/plugin-react": "^4.0.0",
      autoprefixer: "^10.4.14",
      postcss: "^8.4.24",
      tailwindcss: "^3.3.2",
      vite: "^4.3.9"
    }
  }, null, 2),

  'tailwind.config.cjs': `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`,

  'postcss.config.cjs': `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,

  'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`,

  'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Live Lean Elite Quotes</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,

  'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`,

  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  background-color: #09090b; /* zinc-950 */
}`,

  'src/App.jsx': appJsxContent,
  '.gitignore': `node_modules
dist
.DS_Store`
};

// Execution logic
console.log("Starting setup for Live Lean Elite App...");

if (!fs.existsSync('src')) {
  fs.mkdirSync('src');
}

Object.entries(files).forEach(([filename, content]) => {
  const dir = path.dirname(filename);
  if (dir !== '.' && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filename, content);
  console.log("Created: " + filename);
});

console.log("\n🔥 Project Ready! Follow these steps:");
console.log("1. npm install");
console.log("2. npm run dev (to test locally)");
console.log("3. git init && git add . && git commit -m 'Initial commit'");
console.log("4. Push to GitHub and deploy on Vercel!");