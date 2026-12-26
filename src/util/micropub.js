import Micropub from "micropub-helper";
import storage from "./storage";
import { AUTH_SUCCESS_URL } from "../constants";

/** @import {AliasSettings, DraftEntity} from "../omnibear.d.ts" */

const micropub = new Micropub({
	clientId: "https://omnibear.com/client_id.json",
	redirectUri: AUTH_SUCCESS_URL,
	state: "very-secret-omnibear-state",
	scope: "create delete update",
});
export default micropub;

// Load settings when available
storage
	.get([
		"domain",
		"authEndpoint",
		"tokenEndpoint",
		"micropubEndpoint",
		"token",
		"authSecret",
	])
	.then(
		({
			domain,
			authEndpoint,
			tokenEndpoint,
			micropubEndpoint,
			token,
			authSecret,
		}) => {
			if (!authSecret) {
				authSecret = generateAuthSecret();
				// Secret should be stable once set
				storage
					.set({ authSecret })
					.catch((error) => console.error("Problem saving authSecret", error));
			}

			micropub.options = {
				me: domain,
				authEndpoint,
				tokenEndpoint,
				micropubEndpoint,
				token,
				state: authSecret,
			};
		},
	);

/**
 *
 * @param {DraftEntity} entry The entry to post as a reply
 * @param {AliasSettings} aliases Micropub alias settings
 * @returns Promise of post URL on post success
 */
export function postNote(entry, aliases) {
	return micropub.create(
		{
			h: "entry",
			content: entry.content,
			category: entry.tagsArray,
			[aliases.slug]: entry.slug,
			[aliases.syndicateTo]: entry.syndicateList,
			"mp-channel": entry.channels,
		},
		"form",
	);
}

/**
 *
 * @param {DraftEntity} entry The entry to post as a reply
 * @param {String} url URL to reply to
 * @param {AliasSettings} aliases Micropub alias settings
 * @returns Promise of post URL on post success
 */
export function postReply(entry, url, aliases) {
	return micropub.create(
		{
			h: "entry",
			"in-reply-to": url,
			content: entry.content,
			category: entry.tagsArray,
			[aliases.slug]: entry.slug,
			[aliases.syndicateTo]: entry.syndicateList,
			"mp-channel": entry.channels,
		},
		"form",
	);
}

/**
 *
 * @param {DraftEntity} entry The entry to post as a bookmark
 * @param {String} url URL to bookmark
 * @param {AliasSettings} aliases Micropub alias settings
 * @returns Promise of post URL on post success
 */
export function postBookmark(entry, url, aliases) {
	return micropub.create(
		{
			h: "entry",
			"bookmark-of": url,
			name: entry.title,
			content: entry.content,
			category: entry.tagsArray,
			[aliases.slug]: entry.slug,
			[aliases.syndicateTo]: entry.syndicateList,
			"mp-channel": entry.channels,
		},
		"form",
	);
}

/**
 * Create a like post
 * @param {string} url URL to like
 * @returns Promise of post URL
 */
export function postLike(url) {
	const entry = {
		h: "entry",
		"like-of": url,
	};
	return micropub.create(entry, "form");
}

/**
 * Create a repost
 * @param {string} url URL to repost
 * @returns Promise of post URL
 */
export function postRepost(url) {
	const entry = {
		h: "entry",
		"repost-of": url,
	};
	return micropub.create(entry, "form");
}

function generateAuthSecret() {
	return (
		"very-secret-omnibear-state-" + Math.random().toString(36).substring(2, 15)
	);
}
