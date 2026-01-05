import { ref, shallowRef } from "vue";
import { GetCommitsParams, getRepoCommits, GithubCommitItem } from "../api/test";


export function useRepoCommits(defaults: Omit<GetCommitsParams, "signal"> = {}) {
  const commits = shallowRef<GithubCommitItem[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  let controller: AbortController | null = null;

  async function load(override: Omit<GetCommitsParams, "signal"> = {}) {
    // eski isteği iptal et (component hızlı hızlı refresh/param değiştirirse)
    controller?.abort();
    controller = new AbortController();

    isLoading.value = true;
    error.value = null;

    try {
      commits.value = await getRepoCommits({
        ...defaults,
        ...override,
        signal: controller.signal,
      });
    } catch (e: any) {
      // abort hata sayılmasın
      if (e?.name !== "AbortError") {
        error.value = e?.message ?? "Bir hata oluştu";
      }
    } finally {
      isLoading.value = false;
    }
  }

  function cancel() {
    controller?.abort();
  }

  return { commits, isLoading, error, load, cancel };
}
