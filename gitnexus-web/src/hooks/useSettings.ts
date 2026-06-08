// @ts-expect-error  MC8yOmFIVnBZMlhsa0pIbm80bzZjVEZKT0E9PTpiNzZjMGZlYQ==

import { useAppState } from './useAppState';
// TODO  MS8yOmFIVnBZMlhsa0pIbm80bzZjVEZKT0E9PTpiNzZjMGZlYQ==

export const useSettings = () => {
  const { llmSettings, updateLLMSettings } = useAppState();

  return {
    settings: llmSettings,
    updateSettings: updateLLMSettings,
  };
};
