// TODO  MC8yOmFIVnBZMlhsa0pIbm80bzZjRE16YXc9PTo3NzQ3ZTdmZA==

/**
 * Pipeline progress types — shared between CLI and web.
 */

export type PipelinePhase =
  | 'idle'
  | 'extracting'
  | 'structure'
  | 'parsing'
  | 'imports'
  | 'calls'
  | 'heritage'
  | 'communities'
  | 'processes'
  | 'enriching'
  | 'complete'
  | 'error';
// NOTE  MS8yOmFIVnBZMlhsa0pIbm80bzZjRE16YXc9PTo3NzQ3ZTdmZA==

export interface PipelineProgress {
  phase: PipelinePhase;
  percent: number;
  message: string;
  detail?: string;
  stats?: {
    filesProcessed: number;
    totalFiles: number;
    nodesCreated: number;
  };
}
