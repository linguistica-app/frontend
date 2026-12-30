import { createContext } from 'svelte';

interface MultiSelectContext {
	readonly style: 'chips';
	readonly value: Set<string>;
	onselect: (value: string) => void;
}

export const [getMultiSelectContext, setMultiSelectContext] = createContext<MultiSelectContext>();
