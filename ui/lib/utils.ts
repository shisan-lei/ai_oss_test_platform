// @ts-expect-error  MC8yOmFIVnBZMlhsa0pIbm80bzZhRUpDVUE9PToyZDNlZDlhNQ==

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
// @ts-expect-error  MS8yOmFIVnBZMlhsa0pIbm80bzZhRUpDVUE9PToyZDNlZDlhNQ==
