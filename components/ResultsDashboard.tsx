import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import { AlertTriangle, CheckCircle, Smartphone, AlertOctagon, ScanFace, Activity, Video } from 'lucide-react';
import { DeepfakeAnalysisResult } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface ResultsDashboardProps {
  result: DeepfakeAnalysisResult;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result }) => {
  const { t } = useLanguage();
  const isFake = result.verdict === 'FAKE';
  const isSuspicious = result.verdict === 'SUSPICIOUS';
  
  // Colors based on verdict
  const mainColor = isFake ? '#ef4444' : isSuspicious ? '#f59e0b' : '#10b981';
  
  // Defensive coding: Ensure anomalies object exists and has defaults
  const anomalies = result.frameAnomalies || { lighting: 0, texture: 0, warping: 0 };
  const metadata = result.metadataAnalysis || { hasEditTags: false, softwareUsed: null, resolution: 'Unknown' };

  // Use optional chaining inside data mapping to be absolutely safe
  const anomalyData = [
    { name: 'Lighting', score: anomalies?.lighting ?? 0 },
    { name: 'Texture', score: anomalies?.texture ?? 0 },
    { name: 'Warping', score: anomalies?.warping ?? 0 },
  ];

  // Video Analysis Data for Radar Chart
  const videoData = result.videoAnalysis ? [
    { subject: t('results.consistency'), A: result.videoAnalysis.temporalConsistency ?? 0, fullMark: 10 },
    { subject: t('results.sync'), A: result.videoAnalysis.audioVisualSync ?? 0, fullMark: 10 },
    { subject: t('results.movement'), A: result.videoAnalysis.movementNaturalness ?? 0, fullMark: 10 },
  ] : [];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-fade-in">
      
      {/* Top Banner - Verdict */}
      <div className={`
        relative overflow-hidden rounded-xl border p-6 sm:p-8
        ${isFake 
          ? 'bg-red-950/30 border-red-500/50' 
          : isSuspicious 
            ? 'bg-amber-950/30 border-amber-500/50' 
            : 'bg-green-950/30 border-green-500/50'}
      `}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            {isFake ? <AlertOctagon className="w-16 h-16 text-red-500" /> : 
             isSuspicious ? <AlertTriangle className="w-16 h-16 text-amber-500" /> : 
             <CheckCircle className="w-16 h-16 text-green-500" />}
            
            <div>
              <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-1">{t('results.verdict')}</h2>
              <h1 className={`text-4xl font-black tracking-tight ${
                isFake ? 'text-red-500' : isSuspicious ? 'text-amber-500' : 'text-green-500'
              }`}>
                {result.verdict}
              </h1>
              <p className="text-gray-300 mt-2 max-w-xl">
                {result.technicalReasoning}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center bg-cyber-900/50 p-4 rounded-xl border border-white/5 backdrop-blur-sm min-w-[200px]">
             <span className="text-gray-400 text-xs font-mono mb-2">{t('results.probability')}</span>
             <div className="text-5xl font-bold text-white font-mono">
               {result.fakeProbability}%
             </div>
             <div className="w-full bg-gray-700 h-1.5 mt-3 rounded-full overflow-hidden">
               <div 
                 className="h-full transition-all duration-1000 ease-out"
                 style={{ width: `${result.fakeProbability}%`, backgroundColor: mainColor }}
               />
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Card 1: Anomalies Chart (Bar) */}
        <div className="bg-cyber-800/40 border border-cyber-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <ScanFace className="w-5 h-5 text-cyber-accent" />
            <h3 className="font-semibold text-white">{t('results.artifacts')}</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={anomalyData} layout="vertical">
                <XAxis type="number" domain={[0, 10]} hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} width={60} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                  itemStyle={{ color: '#f8fafc' }}
                  cursor={{fill: 'transparent'}}
                />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={20}>
                  {anomalyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 5 ? '#ef4444' : '#06b6d4'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card 2: Detected Issues List */}
        <div className="bg-cyber-800/40 border border-cyber-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-5 h-5 text-cyber-accent" />
            <h3 className="font-semibold text-white">{t('results.flags')}</h3>
          </div>
          
          <div className="space-y-3">
            {result.artifacts && result.artifacts.length > 0 ? (
              result.artifacts.map((artifact, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-cyber-900/50 border border-cyber-700/50">
                  <span className="w-1.5 h-1.5 mt-2 rounded-full bg-red-500 shrink-0" />
                  <p className="text-sm text-gray-300">{artifact}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">
                <CheckCircle className="w-10 h-10 mx-auto mb-3 opacity-20" />
                <p>{t('results.noArtifacts')}</p>
              </div>
            )}
          </div>
        </div>

        {/* Card 3: Metadata Info OR Video Analysis Radar */}
        {result.videoAnalysis ? (
          <div className="bg-cyber-800/40 border border-cyber-700 rounded-xl p-6">
             <div className="flex items-center gap-2 mb-6">
              <Video className="w-5 h-5 text-cyber-accent" />
              <h3 className="font-semibold text-white">{t('results.videoAnalysis')}</h3>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={videoData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                  <Radar
                    name="Score"
                    dataKey="A"
                    stroke="#06b6d4"
                    fill="#06b6d4"
                    fillOpacity={0.3}
                  />
                  <Tooltip 
                     contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                     itemStyle={{ color: '#f8fafc' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center text-xs text-gray-500 mt-[-10px]">Higher is Better (Natural)</div>
          </div>
        ) : (
          <div className="bg-cyber-800/40 border border-cyber-700 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Smartphone className="w-5 h-5 text-cyber-accent" />
              <h3 className="font-semibold text-white">{t('results.metadata')}</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-cyber-700/50">
                <span className="text-gray-400 text-sm">{t('results.resolution')}</span>
                <span className="text-white font-mono text-sm">{metadata.resolution}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-cyber-700/50">
                <span className="text-gray-400 text-sm">{t('results.editing')}</span>
                <span className={`text-sm font-mono ${metadata.hasEditTags ? 'text-red-400' : 'text-green-400'}`}>
                  {metadata.hasEditTags ? t('results.detected') : t('results.clean')}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-cyber-700/50">
                <span className="text-gray-400 text-sm">{t('results.software')}</span>
                <span className="text-white font-mono text-sm text-right">
                  {metadata.softwareUsed || 'Unknown / Stripped'}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-400 text-sm">{t('results.confidence')}</span>
                <span className="text-cyber-accent font-mono text-sm">
                  {(result.confidenceScore * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default ResultsDashboard;