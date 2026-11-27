<script setup lang="ts">
import type { BlogPost } from '~/data/posts'
import { formatPostDate } from '~/data/posts'

defineProps<{ posts: BlogPost[] }>()
</script>

<template>
  <div class="post-list">
    <article
      v-for="post in posts"
      :key="post.slug"
      class="post-card"
    >
      <div class="post-meta">
        <span>{{ post.category }}</span>
        <time
          v-if="post.date"
          :datetime="post.date"
        >{{ formatPostDate(post.date) }}</time>
      </div>
      <h3>
        <NuxtLink :to="`/blog/${post.slug}`">
          {{ post.title }} <span aria-hidden="true">↗</span>
        </NuxtLink>
      </h3>
      <p>{{ post.summary }}</p>
      <ul
        v-if="post.event"
        class="tag-list"
        aria-label="Event details"
      >
        <li>{{ post.event.format }}</li>
      </ul>
    </article>
  </div>
</template>
