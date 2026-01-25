import React, { useState } from 'react';
import { Copy, Check, Server, Lock, Code, Activity } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ApiDocs: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const codeSnippet = `curl -X POST https://api.deepguard.ai/v1/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "type": "image",
    "url": "https://example.com/image.jpg",
    "check_metadata": true
  }'`;

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">{t('api.title')}</h1>
        <p className="text-gray-400">{t('api.subtitle')}</p>
      </div>

      <div className="grid gap-8">
        {/* Endpoint Card */}
        <div className="bg-cyber-800/40 border border-cyber-700 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-cyber-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-900/30 rounded-lg text-blue-400">
                <Server className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-white">/v1/analyze</h2>
            </div>
            <span className="px-3 py-1 bg-green-900/20 text-green-400 border border-green-900 rounded-full text-xs font-mono">
              PRODUCTION READY
            </span>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-gray-500 uppercase block mb-2">{t('api.method')}</label>
                <div className="text-white font-mono bg-cyber-900 p-3 rounded-lg border border-cyber-700">POST</div>
              </div>
              <div>
                <label className="text-xs font-mono text-gray-500 uppercase block mb-2">{t('api.headers')}</label>
                <div className="text-white font-mono bg-cyber-900 p-3 rounded-lg border border-cyber-700 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-gray-500" /> Authorization
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-mono text-gray-500 uppercase">{t('api.body')}</label>
                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs text-cyber-accent hover:text-white transition-colors"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? t('api.copied') : t('api.copy')}
                </button>
              </div>
              <div className="bg-black/50 rounded-lg border border-cyber-700 p-4 font-mono text-sm text-gray-300 overflow-x-auto">
                <pre>{codeSnippet}</pre>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-cyber-900/30 border border-cyber-700/50 rounded-xl">
              <Code className="w-8 h-8 text-purple-500 mb-4" />
              <h3 className="text-white font-semibold mb-2">Restful Design</h3>
              <p className="text-sm text-gray-400">Standard JSON responses with predictable error codes.</p>
            </div>
            <div className="p-6 bg-cyber-900/30 border border-cyber-700/50 rounded-xl">
              <Lock className="w-8 h-8 text-amber-500 mb-4" />
              <h3 className="text-white font-semibold mb-2">Enterprise Security</h3>
              <p className="text-sm text-gray-400">256-bit SSL encryption and strict rate limiting.</p>
            </div>
            <div className="p-6 bg-cyber-900/30 border border-cyber-700/50 rounded-xl">
              <Activity className="w-8 h-8 text-cyber-accent mb-4" />
              <h3 className="text-white font-semibold mb-2">99.9% Uptime</h3>
              <p className="text-sm text-gray-400">Distributed global edge network for low latency.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ApiDocs;