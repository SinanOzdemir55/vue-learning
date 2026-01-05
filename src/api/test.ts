export type GithubCommitItem = {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { name: string; date: string };
  };
};

export type GetCommitsParams = {
  owner?: string;
  repo?: string;
  perPage?: number;
  sha?: string; // branch/commit: "main", "master", tag vs.
  signal?: AbortSignal;
};

export async function getRepoCommits({
  owner = "vuejs",
  repo = "core",
  perPage = 3,
  sha = "main",
  signal,
}: GetCommitsParams = {}): Promise<GithubCommitItem[]> {
  const url = new URL(`https://api.github.com/repos/${owner}/${repo}/commits`);
  url.searchParams.set("per_page", String(perPage));
  url.searchParams.set("sha", sha);

  const res = await fetch(url.toString(), {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub API error: ${res.status} ${res.statusText} - ${text}`);
  }

  return (await res.json()) as GithubCommitItem[];
}
