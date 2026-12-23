import type { Plugin } from 'vite';

export declare const uiFiles: () => Map<string, string>;
export declare const exampleFiles: () => Map<string, string>;
export declare const screenFiles: () => Map<string, string>;
export declare const published: (text: string) => string;
export declare const uiSources: () => Record<string, string>;
export declare const registryText: () => string;
export declare const uiPath: (slug: string) => string | undefined;
export declare const uiGroups: () => Plugin;
