<script setup lang="ts">
import { publishedPosts } from '~/data/posts'

useSeoMeta({
  title: 'Blog — William Plancke',
  description: 'Reflections on tech talks, meetups and the making of my portfolio.'
})

const hasSessionPosts = publishedPosts.some(post => post.category === 'Tech & Meet')
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <main
      id="top"
      class="page-width inner-page"
    >
      <p class="eyebrow">
        Notes & reflections
      </p>
      <h1 class="page-title">
        Beyond the<br>classroom.
      </h1>
      <p class="page-intro">
        Reflections on Tech &amp; Meet sessions: what I learned, who I met and what I’ll take into my work. All sessions took place at Howest University.
      </p>

      <section aria-labelledby="posts-title">
        <h2
          id="posts-title"
          class="section-label posts-label"
        >
          All posts
        </h2>
        <BlogPostList :posts="publishedPosts" />
        <p
          v-if="!hasSessionPosts"
          class="empty-note"
        >
          Tech &amp; Meet reflections will appear here as I publish them.
        </p>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>
