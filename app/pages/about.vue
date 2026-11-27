<script setup lang="ts">
useSeoMeta({
  title: 'About — William Plancke',
  description: 'Meet William Plancke, an AI and data science student exploring technology through projects, talks and meetups.'
})
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <main
      id="top"
      class="page-width inner-page"
    >
      <p class="eyebrow">
        About me
      </p>
      <h1 class="page-title">
        William<br>Plancke.
      </h1>
      <div class="article-body">
        <p>I’m William, an AI and data science student. This portfolio brings together my academic projects and what I learn beyond the classroom.</p>
        <p>My projects explore natural language processing, applied AI and machine learning. You can find my work and its source code on the <NuxtLink to="/#projects">projects section</NuxtLink>.</p>
        <h2>Beyond the classroom</h2>
        <p>I enjoy exploring new ideas at tech talks and meetups. On my blog, I share what I learn, the conversations that stay with me and how these experiences shape my approach to technology.</p>
        <NuxtLink
          class="text-link"
          to="/blog"
        >Read the blog <span aria-hidden="true">→</span></NuxtLink>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>
