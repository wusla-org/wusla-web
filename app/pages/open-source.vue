<script setup lang="ts">
import { fetchRepositories } from "~/utils/github";
import { GITHUB } from "~~/content/site";

usePageSeo({
  title: "Open source",
  description: "Public code from WUSLA, a software studio in Kerala, India: repositories, experiments and tools at github.com/wusla-org.",
});

const { data: repos } = await useAsyncData("repos", () => fetchRepositories(), { default: () => [] });
const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "short" });
</script>

<template>
  <div>
    <PageHead
      chapter="c-ink"
      title="Open source."
      lead="Code we have made public, straight from GitHub."
      :crumbs="[{ name: 'Home', to: '/' }, { name: 'Open source', to: '/open-source' }]"
    >
      <template #acts><a class="btn" :href="GITHUB" rel="noopener">github.com/wusla-org <span class="ar" aria-hidden="true">↗</span></a></template>
    </PageHead>
    <section class="ch c-paper" aria-label="Repositories">
      <div class="g">
        <div v-if="repos.length" class="full cards">
          <a v-for="r in repos" :key="r.id" :href="r.html_url" class="card rv" rel="noopener">
            <h3>{{ r.name }}</h3>
            <p>{{ r.description || "No description yet." }}</p>
            <span class="card-foot"><span>{{ r.language || "Code" }}<template v-if="r.stargazers_count"> · ★ {{ r.stargazers_count }}</template></span><span>Updated {{ fmt(r.updated_at) }}</span></span>
          </a>
        </div>
        <p v-else class="full lead">The repository list couldn't be loaded when this page was built. Everything is at <a class="tl" :href="GITHUB" rel="noopener">github.com/wusla-org</a>.</p>
      </div>
    </section>
    <ContactBand />
  </div>
</template>
