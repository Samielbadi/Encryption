import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  const [mode, setMode] = useState('encrypt'); // 'encrypt' or 'decrypt'
  const [encryptInput, setEncryptInput] = useState('');
  const [encryptResult, setEncryptResult] = useState('');
  const [decryptInput, setDecryptInput] = useState('');
  const [decryptResult, setDecryptResult] = useState('');

  const isEncrypt = mode === 'encrypt';

  const handleEncrypt = () => {
    if (!encryptInput.trim()) {
      toast.error('Please enter some text');
      return;
    }
    try {
      const encoded = btoa(encryptInput);
      setEncryptResult(encoded);
      toast.success('Encrypted!');
    } catch (err) {
      toast.error('Encoding failed – invalid characters?');
    }
  };

  const handleDecrypt = () => {
    if (!decryptInput.trim()) {
      toast.error('Please paste Base64 text');
      return;
    }
    try {
      const decoded = atob(decryptInput);
      setDecryptResult(decoded);
      toast.success('Decrypted!');
    } catch (err) {
      toast.error('Invalid Base64 format');
    }
  };

  const copy = (text) => {
    if (!text) {
      toast.error('Nothing to copy');
      return;
    }
    navigator.clipboard.writeText(text).then(
      () => toast.success('Copied!'),
      () => toast.error('Copy failed')
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center px-4 pb-10">
      <Toaster position="top-center" toastOptions={{ duration: 2500 }} />

      {/* Toggle Buttons */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-10 flex gap-5 bg-white/80 backdrop-blur-lg shadow-xl px-7 py-4 rounded-full border border-slate-200">
        <button
          onClick={() => setMode('encrypt')}
          className={`px-8 py-3 font-semibold rounded-full transition-all duration-300 text-base ${
            isEncrypt
              ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/40 scale-105'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Encrypt
        </button>
        <button
          onClick={() => setMode('decrypt')}
          className={`px-8 py-3 font-semibold rounded-full transition-all duration-300 text-base ${
            !isEncrypt
              ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/40 scale-105'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Decrypt
        </button>
      </div>

      <main className="mt-32 w-full max-w-5xl">
        {isEncrypt ? (
          <div className="flex flex-col md:flex-row gap-10 justify-center">
            {/* Input */}
            <div className="flex-1 max-w-lg">
              <h2 className="text-2xl font-bold text-teal-700 mb-4 text-center md:text-left">Encrypt</h2>
              <textarea
                value={encryptInput}
                onChange={(e) => setEncryptInput(e.target.value)}
                placeholder="Type or paste your text here..."
                className="w-full h-56 p-5 rounded-2xl border-2 border-teal-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none resize-none shadow-sm font-sans"
              />
              <button
                onClick={handleEncrypt}
                className="mt-4 w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl shadow-md transition-all active:scale-[0.98]"
              >
                Encrypt → Base64
              </button>
            </div>

            {/* Result */}
            <div className="flex-1 max-w-lg relative">
              <h2 className="text-2xl font-bold text-teal-700 mb-4 text-center md:text-left">Result</h2>
              <div className="relative">
                <textarea
                  readOnly
                  value={encryptResult}
                  placeholder="Base64 result will appear here..."
                  className="w-full h-56 p-5 rounded-2xl border-2 border-teal-200 bg-slate-50/70 font-mono text-sm outline-none resize-none shadow-inner"
                />
                {encryptResult && (
                  <button
                    onClick={() => copy(encryptResult)}
                    className="absolute top-4 right-4 px-5 py-2 bg-teal-700 hover:bg-teal-800 text-white text-sm rounded-lg shadow transition"
                  >
                    Copy
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-10 justify-center">
            {/* Input */}
            <div className="flex-1 max-w-lg">
              <h2 className="text-2xl font-bold text-violet-700 mb-4 text-center md:text-left">Decrypt</h2>
              <textarea
                value={decryptInput}
                onChange={(e) => setDecryptInput(e.target.value)}
                placeholder="Paste your Base64 string here..."
                className="w-full h-56 p-5 rounded-2xl border-2 border-violet-200 bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none resize-none shadow-sm font-sans"
              />
              <button
                onClick={handleDecrypt}
                className="mt-4 w-full py-3.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl shadow-md transition-all active:scale-[0.98]"
              >
                Decrypt ← Base64
              </button>
            </div>

            {/* Result */}
            <div className="flex-1 max-w-lg relative">
              <h2 className="text-2xl font-bold text-violet-700 mb-4 text-center md:text-left">Result</h2>
              <div className="relative">
                <textarea
                  readOnly
                  value={decryptResult}
                  placeholder="Original text will appear here..."
                  className="w-full h-56 p-5 rounded-2xl border-2 border-violet-200 bg-slate-50/70 font-mono text-sm outline-none resize-none shadow-inner"
                />
                {decryptResult && (
                  <button
                    onClick={() => copy(decryptResult)}
                    className="absolute top-4 right-4 px-5 py-2 bg-violet-700 hover:bg-violet-800 text-white text-sm rounded-lg shadow transition"
                  >
                    Copy
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-auto pt-10 text-slate-500 text-sm">
        Created By Sami • Meknes • 2026
      </footer>
    </div>
  );
}

export default App;