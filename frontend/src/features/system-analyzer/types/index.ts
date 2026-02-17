export interface AnalysisData {
  file_name: string;
  content_type: string;
  file_size: number;
  architecture?: {
    components?: SystemComponentData[];
    assets?: SystemAssetData[];
  };
  [key: string]: unknown;
}

export type ActionState = {
  success: boolean;
  message?: string;
  data?: AnalysisData | null;
};

export interface SystemAssetData {
  id: string;
  name: string;
  description: string;
  sensitivity: 'high' | 'medium' | 'low' | string;
}

export interface SystemComponentData {
    id: string;
    name: string;
    type: string;
    description: string;
    assets: string[];
    trustLevel: string;
}