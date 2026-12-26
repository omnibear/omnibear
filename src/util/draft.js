import storage from "./storage";

/** @import {DraftEntry} from "../omnibear.d.ts" */

/**
 * @returns {DraftEntry}
 */
export function createEmptyDraft() {
	return {
		title: "",
		content: "",
		category: [],
		slug: "",
		syndicateTo: [],
		channels: [],
		type: null,
	};
}
const KEYS = /** @type {Array<keyof DraftEntry>}	*/ (
	Object.keys(createEmptyDraft())
);

export async function getDraft() {
	const { draft } = await storage.get(["draft"]);
	return { ...createEmptyDraft(), ...draft };
}

/**
 * Saves the draft post to storage
 * @param {DraftEntry} draft Draft post to save
 */
export async function saveDraft(draft) {
	const clean = {};
	KEYS.forEach((key) => {
		clean[key] = draft[key];
	});

	await storage.set({ draft: clean });
}
