import { createContext } from 'svelte';

export interface FormContext {
	readonly enabled: boolean;
	readonly folded: boolean;
}

export const [getFormContext, setFormContext] = createContext<FormContext>();
