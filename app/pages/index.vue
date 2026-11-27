<script setup lang="ts">
import { publishedPosts } from '~/data/posts'

const projectSections = [
  {
    id: 'bachelors',
    title: 'Bachelor\'s',
    description: 'University-issued projects created to learn and practise data science and AI engineering.',
    projects: [
      {
        number: '01',
        title: 'Thesis',
        description: 'Research on the difference in performance of language-based models trained on synthetic data vs. on real world data. This project is where I have learned the most and it is the biggest contribution that I have personally given to the field.',
        tags: ['Featured', 'NLP', 'Modular AI pipeline', 'In progress'],
        repository: 'https://github.com/williamplancke/bachelor-thesis-lab'
      },
      {
        number: '02',
        title: 'CV Convertor',
        description: 'End-to-end pipeline to convert CVs into a standardised format.',
        tags: ['NLP', 'Applied AI', 'In progress'],
        repository: 'https://github.com/JWJ-Projects/Axxes-cv-convertor'
      },
      {
        number: '03',
        title: 'Hotel customer value predictor',
        description: 'Performing regression and classification on a simulated dataset to predict customer value. This project has also been made production-ready with AzureML and Kubernetes.',
        tags: ['Simulated', 'Machine learning'],
        repository: 'https://github.com/williamplancke/mlops-project'
      }
    ]
  }
]
</script>

<template>
  <div class="site-shell">
    <SiteHeader />

    <main id="top">
      <section
        class="hero page-width"
        aria-labelledby="page-title"
      >
        <p class="eyebrow">
          AI Student
        </p>
        <h1 id="page-title">
          William<br>
          <span>Plancke</span>
        </h1>
      </section>

      <section
        id="projects"
        class="projects page-width section-grid"
        aria-labelledby="projects-title"
      >
        <h2
          id="projects-title"
          class="section-label"
        >
          01 / Projects
        </h2>
        <div class="section-content">
          <section
            v-for="section in projectSections"
            :key="section.id"
            class="project-group"
            :aria-labelledby="`${section.id}-title`"
          >
            <div class="section-heading">
              <h3 :id="`${section.id}-title`">
                {{ section.title }}
              </h3>
              <p>{{ section.description }}</p>
            </div>

            <div class="project-list">
              <article
                v-for="project in section.projects"
                :key="project.repository || project.title"
                class="project-card"
              >
                <span class="project-number">{{ project.number }}</span>
                <div class="project-details">
                  <h4>{{ project.title }}</h4>
                  <p>{{ project.description }}</p>
                  <ul
                    class="tag-list"
                    :aria-label="`${project.title} technologies`"
                  >
                    <li
                      v-for="tag in project.tags"
                      :key="tag"
                    >
                      {{ tag }}
                    </li>
                  </ul>
                </div>
                <a
                  v-if="project.repository"
                  class="repo-link"
                  :href="project.repository"
                  target="_blank"
                  rel="noreferrer"
                  :aria-label="`Open ${project.title} on GitHub`"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <span
                  v-else
                  class="repo-link repo-link--muted"
                >Link soon</span>
              </article>
            </div>
          </section>
        </div>
      </section>
      <section
        id="blog"
        class="page-width section-grid"
        aria-labelledby="blog-title"
      >
        <h2
          id="blog-title"
          class="section-label"
        >
          02 / Blog
        </h2>
        <div class="section-content">
          <div class="section-heading">
            <h3>Beyond<br>the classroom.</h3>
            <p>Tech &amp; Meet reflections, new perspectives and the making of this portfolio.</p>
          </div>
          <BlogPostList :posts="publishedPosts.slice(0, 3)" />
          <NuxtLink
            class="text-link blog-more"
            to="/blog"
          >Explore the blog <span aria-hidden="true">→</span></NuxtLink>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
