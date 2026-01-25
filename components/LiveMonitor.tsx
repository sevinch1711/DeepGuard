import React, { useEffect, useState } from 'react';
import { Activity, Globe, Shield, Wifi, Server, Radio } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const LiveMonitor: React.FC = () => {
  const { t } = useLanguage();
  const [logs, setLogs] = useState<any[]>([]);

  // Simulate incoming logs
  useEffect(() => {
    const addLog = () => {
      const types = ['VIDEO_SCAN', 'IMAGE_FORENSICS', 'AUDIO_ANALYSIS', 'NETWORK_INTRUSION'];
      const origins = ['US-EAST', 'EU-WEST', 'ASIA-PACIFIC', 'SA-BRAZIL', 'UZ-CENTRAL', 'RU-NORTH'];
      const statuses = ['CLEAN', 'CLEAN', 'CLEAN', 'SUSPICIOUS', 'FAKE', 'MALICIOUS'];
      
      const randomIP = () => `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;

      const newLog = {
        id: Math.random().toString(36).substring(7).toUpperCase(),
        timestamp: new Date().toLocaleTimeString(),
        type: types[Math.floor(Math.random() * types.length)],
        origin: origins[Math.floor(Math.random() * origins.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        ip: randomIP()
      };

      setLogs(prev => [newLog, ...prev].slice(0, 8));
    };

    const interval = setInterval(addLog, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">{t('monitor.title')}</h1>
          <div className="h-1 w-20 bg-cyber-accent rounded-full"></div>
        </div>
        
        {/* Data Source Indicator */}
        <div className="bg-cyber-800/60 border border-cyber-700/50 rounded-lg py-2 px-4 flex items-center gap-3 backdrop-blur-sm">
           <div className="relative">
             <Server className="w-5 h-5 text-gray-400" />
             <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
           </div>
           <div>
             <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">{t('monitor.dataSource')}</div>
             <div className="text-xs font-semibold text-cyber-accent font-mono flex items-center gap-2">
               {t('monitor.connectedTo')}
               <Radio className="w-3 h-3 animate-pulse" />
             </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats Column */}
        <div className="space-y-6">
          <div className="bg-cyber-800/40 border border-cyber-700 p-6 rounded-xl relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 bg-cyber-accent/5 w-24 h-24 rounded-full blur-2xl group-hover:bg-cyber-accent/10 transition-all"></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <h3 className="text-gray-400 text-sm font-mono">{t('monitor.activeNodes')}</h3>
              <Globe className="text-cyber-accent w-5 h-5" />
            </div>
            <div className="text-4xl font-mono text-white font-bold relative z-10">1,204</div>
            <div className="text-xs text-green-400 mt-2 flex items-center gap-1 relative z-10">
              <Activity className="w-3 h-3" /> +12% vs last hour
            </div>
          </div>

          <div className="bg-cyber-800/40 border border-cyber-700 p-6 rounded-xl relative overflow-hidden">
             <div className="absolute -right-4 -top-4 bg-blue-500/5 w-24 h-24 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <h3 className="text-gray-400 text-sm font-mono">{t('monitor.scannedToday')}</h3>
              <Wifi className="text-blue-500 w-5 h-5" />
            </div>
            <div className="text-4xl font-mono text-white font-bold relative z-10">84,392</div>
          </div>

          <div className="bg-cyber-800/40 border border-cyber-700 p-6 rounded-xl relative overflow-hidden">
             <div className="absolute -right-4 -top-4 bg-red-500/5 w-24 h-24 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <h3 className="text-gray-400 text-sm font-mono">{t('monitor.threatsBlocked')}</h3>
              <Shield className="text-red-500 w-5 h-5" />
            </div>
            <div className="text-4xl font-mono text-white font-bold text-red-500 relative z-10">3,129</div>
          </div>
        </div>

        {/* Live Logs */}
        <div className="lg:col-span-2 bg-black/40 border border-cyber-700 rounded-xl overflow-hidden shadow-xl shadow-black/50">
          <div className="p-4 border-b border-cyber-700 bg-cyber-900/50 flex justify-between items-center backdrop-blur-md">
            <h3 className="text-white font-mono text-sm flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyber-accent" />
              {t('monitor.recentActivity')}
            </h3>
            <div className="flex gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse delay-75"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse delay-150"></span>
            </div>
          </div>
          
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-gray-500 font-mono text-xs border-b border-cyber-700/50 bg-cyber-900/20">
                  <th className="pl-4 py-3">{t('monitor.timestamp')}</th>
                  <th className="py-3">{t('monitor.sourceIp')}</th>
                  <th className="py-3">{t('monitor.type')}</th>
                  <th className="py-3">{t('monitor.origin')}</th>
                  <th className="pr-4 py-3 text-right">{t('monitor.status')}</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {logs.map((log, i) => (
                  <tr key={log.id + i} className="border-b border-cyber-800/50 last:border-0 hover:bg-white/5 transition-colors group">
                    <td className="pl-4 py-3 text-gray-400 group-hover:text-white transition-colors">{log.timestamp}</td>
                    <td className="py-3 text-cyber-accent/80 font-mono text-xs">{log.ip}</td>
                    <td className="py-3 text-gray-300 text-xs">{log.type}</td>
                    <td className="py-3 text-gray-400 text-xs">{log.origin}</td>
                    <td className="pr-4 py-3 text-right">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider ${
                        ['FAKE', 'MALICIOUS'].includes(log.status) ? 'bg-red-950/40 text-red-500 border border-red-900/50' :
                        log.status === 'SUSPICIOUS' ? 'bg-amber-950/40 text-amber-500 border border-amber-900/50' :
                        'bg-green-950/40 text-green-500 border border-green-900/50'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMonitor;