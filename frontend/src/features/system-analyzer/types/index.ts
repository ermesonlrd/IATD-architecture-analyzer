export interface AnalysisStructure {
  fileName: string;
  contentType: string;
  fileSize: number;
  model: string;
  architecture?: SystemArchitectureStructure;
  threatReports?: ThreatReportsStructure;
  extractArchitectureExecutionTime?: number;
  threatModelingExecutionTime?: number;
  [key: string]: unknown;
}

export type ActionState = {
  success: boolean;
  message?: string;
  data?: AnalysisStructure | null;
};

export interface SystemAssetStructure {
  id: string;
  name: string;
  description: string;
  sensitivity: "high" | "medium" | "low" | string;
}

export interface SystemComponentStructure {
  id: string;
  name: string;
  type: string;
  description: string;
  assets: string[];
  trustLevel: string;
}

export interface SystemDataFlowStructure {
  id: string;
  source: string;
  destination: string;
  description: string;
  dataClassification:
    | "public"
    | "internal"
    | "confidential"
    | "restricted"
    | string;
}

export interface SystemTrustBoundaryStructure {
  id: string;
  name: string;
  description: string;
  components: string[];
}

export interface SystemArchitectureStructure {
  components?: SystemComponentStructure[];
  assets?: SystemAssetStructure[];
  dataFlows?: SystemDataFlowStructure[];
  trustBoundaries?: SystemTrustBoundaryStructure[];
}

export interface ThreatReportsStructure {
  threatModelingReport?: string;
  strideThreatReport?: ThreatReportEntryStructure[];
  threatModelingReportTranslated?: string;
  strideThreatReportTranslated?: ThreatReportEntryStructure[];
}

export interface ThreatReportEntryStructure {
  id: string;
  affectedElements: string[];
  strideCategory: string;
  threatDescription: string;
  impact: string;
  proposedMitigation: string;
  notes?: string;
}
