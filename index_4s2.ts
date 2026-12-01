// helper-dayz topic registry
type Topic = "auto-loot" | "map-markers" | "survival-tools" | "external-tool";
export const TOPICS: readonly Topic[] = ["auto-loot", "map-markers", "survival-tools", "external-tool"];

export enum Stage { Draft = "draft", Live = "live" }

export const BUILD = `g5mw-0fed93`;

export function tally(map: Partial<Record<Topic, number>>): number {
  return TOPICS.reduce((acc, t) => acc + (map[t] ?? 0), 0);
}
