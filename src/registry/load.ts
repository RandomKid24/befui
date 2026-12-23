import type { ComponentType } from 'react';

// Where every demo and screen is. A long list, so it is its own file and only comes along with the first demo.
type Load = () => Promise<{ default: ComponentType }>;
const files = { ...import.meta.glob('/src/examples/*/*.tsx'), ...import.meta.glob('/src/{blocks,dashboards}/*.tsx') } as Record<string, Load>;
export const load = (file: string) => files[`/src/${file}.tsx`]!();
