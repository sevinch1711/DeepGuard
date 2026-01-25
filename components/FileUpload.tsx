import React, { useCallback, useState } from 'react';
import { Upload, FileVideo, Mic, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface FileUploadProps {
  onFileSelect: (file: File, type: 'video' | 'image' | 'audio') => void;
  disabled: boolean;
}

type UploadMode = 'video' | 'image' | 'audio';

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, disabled }) => {
  const [dragActive, setDragActive] = useState(false);
  const [mode, setMode] = useState<UploadMode>('video');
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const getAcceptedFormats = (m: UploadMode) => {
    switch(m) {
      case 'video': return 'video/mp4,video/quicktime,video/webm,video/x-m4v';
      case 'image': return 'image/jpeg,image/png,image/webp';
      case 'audio': return 'audio/mpeg,audio/wav,audio/aac,audio/webm,audio/ogg';
      default: return '*/*';
    }
  };

  const validateAndUpload = (file: File) => {
    setError(null);
    
    // Check type matches mode
    const type = file.type;
    let isValid = false;

    if (mode === 'video' && type.startsWith('video/')) isValid = true;
    if (mode === 'image' && type.startsWith('image/')) isValid = true;
    if (mode === 'audio' && type.startsWith('audio/')) isValid = true;

    if (!isValid) {
      setError(t('upload.errorType'));
      return;
    }
    
    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      setError(t('upload.errorSize'));
      return;
    }

    onFileSelect(file, mode);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0] && !disabled) {
      validateAndUpload(e.dataTransfer.files[0]);
    }
  }, [disabled, mode, t]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0] && !disabled) {
      validateAndUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      {/* Mode Selectors */}
      <div className="flex p-1 bg-cyber-800/50 rounded-xl border border-cyber-700/50">
        <button
          onClick={() => setMode('video')}
          disabled={disabled}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
            mode === 'video' 
              ? 'bg-cyber-accent text-white shadow-lg shadow-cyber-accent/20' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <FileVideo className="w-4 h-4" />
          {t('upload.modes.video')}
        </button>
        <button
          onClick={() => setMode('image')}
          disabled={disabled}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
            mode === 'image' 
              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/20' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          {t('upload.modes.image')}
        </button>
        <button
          onClick={() => setMode('audio')}
          disabled={disabled}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
            mode === 'audio' 
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Mic className="w-4 h-4" />
          {t('upload.modes.audio')}
        </button>
      </div>

      <div 
        className={`relative group rounded-2xl border-2 border-dashed transition-all duration-300 ease-in-out
          ${dragActive 
            ? mode === 'video' ? 'border-cyber-accent bg-cyber-accent/10' 
              : mode === 'image' ? 'border-purple-500 bg-purple-500/10'
              : 'border-amber-500 bg-amber-500/10'
            : 'border-cyber-700 bg-cyber-800/50 hover:border-cyber-accent/50'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          onChange={handleChange}
          disabled={disabled}
          accept={getAcceptedFormats(mode)}
        />
        
        <div className="flex flex-col items-center justify-center p-10 sm:p-14 text-center">
          <div className={`p-4 rounded-full mb-4 transition-colors ${
            dragActive 
              ? mode === 'video' ? 'bg-cyber-accent/20' : mode === 'image' ? 'bg-purple-500/20' : 'bg-amber-500/20'
              : 'bg-cyber-700/50'
          }`}>
            <Upload className={`w-8 h-8 ${
              dragActive 
                ? mode === 'video' ? 'text-cyber-accent' : mode === 'image' ? 'text-purple-500' : 'text-amber-500'
                : 'text-gray-400'
            }`} />
          </div>
          
          <h3 className="text-lg font-semibold text-white mb-2">
            {t('upload.title')}
          </h3>
          <p className="text-gray-400 text-sm max-w-sm mb-6">
            {t('upload.desc')}
            <br/>
            <span className="text-xs text-gray-500 mt-2 block font-mono">
              {mode === 'video' ? t('upload.supportedVideo') : 
               mode === 'image' ? t('upload.supportedImage') : 
               t('upload.supportedAudio')}
            </span>
          </p>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-900/20 border border-red-500/30 rounded-lg flex items-center gap-3 text-red-400 text-sm animate-pulse-fast">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
};

export default FileUpload;