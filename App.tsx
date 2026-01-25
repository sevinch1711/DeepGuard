import React, { useState } from 'react';
import Navbar from './components/Navbar';
import FileUpload from './components/FileUpload';
import ResultsDashboard from './components/ResultsDashboard';
import { AnalysisStatus, DeepfakeAnalysisResult, UploadedFile } from './types';
import { analyzeMediaForDeepfake } from './services/geminiService';
import { fileToBase64, extractFrameFromVideo } from './utils/fileUtils';
import { AlertCircle } from 'lucide-react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

// Create a main content component to use the hook inside the provider
const MainContent: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [result, setResult] = useState<DeepfakeAnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const { t, language } = useLanguage();

  const handleFileSelect = async (file: File, type: 'video' | 'image' | 'audio') => {
    setStatus(AnalysisStatus.PROCESSING);
    setErrorMsg(null);
    setResult(null);

    try {
      let base64Data = '';
      let previewUrl = '';
      let mimeType = file.type;

      if (type === 'video') {
        // 1. Extract a frame purely for the UI preview thumbnail
        try {
          const frameData = await extractFrameFromVideo(file);
          previewUrl = frameData.previewUrl;
        } catch (e) {
          // Fallback if extraction fails
          previewUrl = 'https://images.unsplash.com/photo-1535016120720-40c6874c3b1c?auto=format&fit=crop&q=80&w=1000';
        }
        
        // 2. Convert the ENTIRE video file to base64 for temporal analysis
        base64Data = await fileToBase64(file);
        setUploadedFile({ file, previewUrl, type: 'video' });
        
      } else if (type === 'audio') {
        // Audio doesn't have a visual preview, use a placeholder
        base64Data = await fileToBase64(file);
        // Use a generic audio wave visualization image as preview
        previewUrl = 'https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&q=80&w=1000';
        setUploadedFile({ file, previewUrl, type: 'audio' });

      } else {
        // Image
        base64Data = await fileToBase64(file);
        previewUrl = URL.createObjectURL(file);
        setUploadedFile({ file, previewUrl, type: 'image' });
      }
      
      setStatus(AnalysisStatus.ANALYZING);
      
      // Call Gemini Service with current language
      const analysisResult = await analyzeMediaForDeepfake(base64Data, mimeType, language);
      
      setResult(analysisResult);
      setStatus(AnalysisStatus.COMPLETED);

    } catch (error) {
      console.error(error);
      setErrorMsg(error instanceof Error ? error.message : "An unexpected error occurred during analysis.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(AnalysisStatus.IDLE);
    setUploadedFile(null);
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-cyber-900 font-sans selection:bg-cyber-accent/30 selection:text-white pb-20">
      <Navbar />
      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 animate-fade-in">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              {t('hero.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-blue-600">{t('hero.highlight')}</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              {t('hero.subtitle')}
            </p>
          </div>

          {status === AnalysisStatus.IDLE && (
            <div className="animate-fade-in-up">
              <FileUpload 
                onFileSelect={handleFileSelect} 
                disabled={false} 
              />
            </div>
          )}

          {(status === AnalysisStatus.PROCESSING || status === AnalysisStatus.ANALYZING) && (
            <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 border-t-4 border-cyber-accent rounded-full animate-spin"></div>
                <div className="absolute inset-2 border-r-4 border-blue-600 rounded-full animate-spin-reverse opacity-70"></div>
              </div>
              <h2 className="text-2xl font-mono font-bold text-white mb-2">
                {status === AnalysisStatus.PROCESSING ? t('status.preprocessing') : t('status.analyzing')}
              </h2>
              <p className="text-gray-400 text-sm font-mono">
                {t('status.scanning')}
              </p>
            </div>
          )}

          {status === AnalysisStatus.ERROR && (
            <div className="max-w-2xl mx-auto text-center p-8 bg-red-950/20 border border-red-500/30 rounded-xl">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{t('status.failed')}</h3>
              <p className="text-red-300 mb-6">{errorMsg}</p>
              <button 
                onClick={handleReset}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
              >
                {t('status.tryAgain')}
              </button>
            </div>
          )}

          {status === AnalysisStatus.COMPLETED && result && uploadedFile && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-col items-center mb-8">
                 <div className="relative group rounded-xl overflow-hidden border border-cyber-700 max-w-md w-full shadow-2xl shadow-cyber-900">
                    <img 
                      src={uploadedFile.previewUrl} 
                      alt="Analysis Subject" 
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-accent/10 to-transparent w-full h-1/2 animate-scan pointer-events-none border-b border-cyber-accent/50"></div>
                    
                    <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur-sm p-2 flex justify-between items-center">
                      <span className="text-xs font-mono text-gray-300 uppercase">{uploadedFile.type} {t('results.source')}</span>
                      <button 
                        onClick={handleReset}
                        className="text-xs text-cyber-accent hover:text-white underline"
                      >
                        {t('results.analyzeNew')}
                      </button>
                    </div>
                 </div>
              </div>

              <ResultsDashboard result={result} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
};

export default App;