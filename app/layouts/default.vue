<template>
  <div id="top">
    <a href="#main" class="skip-link">Skip to content</a>
    <LaunchBar />
    <SiteHeader />
    <main id="main" tabindex="-1"><slot /></main>
    <SiteFooter />
  </div>
</template>
