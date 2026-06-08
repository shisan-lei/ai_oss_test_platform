// @ts-expect-error  MC8yOmFIVnBZMlhsa0pIbm80bzZZMmhpY1E9PTphYWVkNDlhZA==

export const generateId = (label: string, name: string): string => {
  return `${label}:${name}`;
};
// @ts-expect-error  MS8yOmFIVnBZMlhsa0pIbm80bzZZMmhpY1E9PTphYWVkNDlhZA==
