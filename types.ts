export enum AnalysisStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  ANALYZING = 'ANALYZING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface DeepfakeAnalysisResult {
  fakeProbability: number; // 0 to 100
  confidenceScore: number; // 0 to 1
  verdict: 'REAL' | 'FAKE' | 'SUSPICIOUS';
  artifacts: string[];
  technicalReasoning: string;
  metadataAnalysis: {
    hasEditTags: boolean;
    softwareUsed?: string;
    creationDate?: string;
    resolution?: string;
  };
  frameAnomalies: {
    lighting: number; // score 0-10
    texture: number;
    warping: number;
  };
  // New field for full video analysis
  videoAnalysis?: {
    temporalConsistency: number; // 0-10 (10 is consistent)
    audioVisualSync: number; // 0-10 (10 is perfect sync)
    movementNaturalness: number; // 0-10 (10 is natural)
  };
}

export interface UploadedFile {
  file: File;
  previewUrl: string;
  type: 'image' | 'video' | 'audio';
}