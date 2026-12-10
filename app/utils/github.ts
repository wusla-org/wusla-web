export interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

/** Public repositories of the wusla-org account. Called at build time, so
 *  the prerendered page carries the list; returns [] if GitHub can't be reached. */
export async function fetchRepositories(): Promise<Repository[]> {
  try {
    const data = await $fetch<Repository[]>("https://api.github.com/users/wusla-org/repos", {
      query: { sort: "updated", direction: "desc", per_page: 30 },
      headers: { Accept: "application/vnd.github+json", "User-Agent": "wusla-site-build" },
      timeout: 10000,
    });
    return data.filter(repo => repo.name !== ".github" && !repo.fork);
  } catch {
    return [];
  }
}
