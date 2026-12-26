/** An entry on the page that the user is interacting with */
export interface ContextEntry {
  type?: "page" | "item" | "link" | string;
  /** Url of the entry */
  url: string;
  /** Article title if available */
  title?: string;
  /** Whether the page supports webmentions */
  webmention?: boolean;
}

/** Dropdown option for selecting reply context */
export interface EntryOption extends ContextEntry {
  /** Description of the option */
  name: string;
  /** If the option should be disabled */
  isDisabled?: boolean;
}

/**
 * Micropub syndication target account/service details.
 * Spec: https://www.w3.org/TR/micropub/#syndication-targets
 */
export interface MicropubSyndicationTargetDetails {
  /** Human-readable name to display in the client UI. */
  name: string;
  /** Optional URL for the service or user profile. */
  url?: string;
  /** Optional image URL for the service or user. */
  photo?: string;
}

/**
 * Micropub syndication target returned from q=syndicate-to or q=config.
 * Spec: https://www.w3.org/TR/micropub/#syndication-targets
 */
export interface MicropubSyndicationTarget {
  /** Opaque identifier sent back in mp-syndicate-to. */
  uid: string;
  /** Human-readable destination label for users. */
  name: string;
  /** Optional destination service metadata. */
  service?: MicropubSyndicationTargetDetails;
  /** Optional destination user/account metadata. */
  user?: MicropubSyndicationTargetDetails;
}

export interface MicropubSyndicationTargetsResponse {
  "syndicate-to": MicropubSyndicationTarget[];
}

export interface Entry {
  title: string;
  content: string;
  category: string[];
  slug: string;
  syndicateTo: string[];
  channels: string[];
  type: string | null;
}

export interface DraftEntity {
  title: string;
  content: string;
  tagsArray: string[];
  slug: string;
  syndicateList: string[];
  channels: string[];
  type: string | null;
}

export interface AliasSettings {
  slug: string;
  syndicateTo: string;
}
