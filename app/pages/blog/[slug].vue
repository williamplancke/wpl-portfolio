<script setup lang="ts">
import { formatPostDate, publishedPosts } from '~/data/posts'

const route = useRoute()
const post = computed(() => publishedPosts.find(entry => entry.slug === route.params.slug))

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

const baseURL = useRuntimeConfig().app.baseURL

useSeoMeta({
  title: () => `${post.value?.title ?? 'Post not found'} — William Plancke`,
  description: () => post.value?.summary,
  ogTitle: () => post.value?.title,
  ogDescription: () => post.value?.summary,
  ogType: 'article'
})
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <main
      id="top"
      class="page-width inner-page"
    >
      <NuxtLink
        class="text-link"
        to="/blog"
      >← All posts</NuxtLink>
      <article
        v-if="post"
        class="blog-article"
      >
        <header>
          <p class="eyebrow">
            {{ post.category }}
          </p>
          <h1 class="article-title">
            {{ post.title }}
          </h1>
          <div class="post-meta">
            <span>By William Plancke</span>
            <time
              v-if="post.date"
              :datetime="post.date"
            >{{ formatPostDate(post.date) }}</time>
          </div>
          <p class="page-intro">
            {{ post.summary }}
          </p>
          <dl
            v-if="post.event"
            class="event-details"
          >
            <div><dt>Speaker</dt><dd>{{ post.event.speaker }}</dd></div>
            <div><dt>Attendance</dt><dd>{{ post.event.format }}</dd></div>
          </dl>
        </header>

        <figure
          v-if="post.photo"
          class="event-photo"
        >
          <img
            :src="`${baseURL}${post.photo.src.replace(/^\/+/, '')}`"
            :alt="post.photo.alt"
          >
          <figcaption>{{ post.photo.caption }}</figcaption>
        </figure>
        <p
          v-else-if="post.event"
          class="empty-note"
        >
          Event photo not yet added.
        </p>

        <div class="article-body">
          <section
            v-for="section in post.sections"
            :key="section.heading"
          >
            <h2>{{ section.heading }}</h2>
            <p
              v-for="paragraph in section.paragraphs"
              :key="paragraph"
            >
              {{ paragraph }}
            </p>
          </section>
        </div>
      </article>
    </main>
    <SiteFooter />
  </div>
</template>
