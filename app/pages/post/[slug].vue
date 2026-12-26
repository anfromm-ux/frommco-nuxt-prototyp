<script setup lang="ts">
const route = useRoute()
const path = `/post/${route.params.slug}`
const { data: post } = await useAsyncData(path, () => queryCollection('blog').path(path).first())
if (!post.value) throw createError({ statusCode: 404, statusMessage: 'Beitrag nicht gefunden', fatal: true })
const p = post.value
usePageSeo(path, p.seoTitle, p.description)
useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', 'headline': p.title, 'description': p.description, 'author': { '@type': 'Person', 'name': p.author }, 'datePublished': p.published, 'dateModified': p.updated, 'mainEntityOfPage': `https://www.frommco.com${path}` }) }] })
const day = (d: string) => new Intl.DateTimeFormat('de-CH', { dateStyle: 'long', timeZone: 'Europe/Zurich' }).format(new Date(d))
</script>

<template>
  <article class="post">
    <p class="meta">{{ p.author }} · <time :datetime="p.published">{{ day(p.published) }}</time> · Aktualisiert: <time :datetime="p.updated">{{ day(p.updated) }}</time></p>
    <h1>{{ p.title }}</h1>
    <ContentRenderer :value="p" class="body" />
  </article>
</template>

<style scoped>
.post{width:min(760px,100% - 32px);margin:36px auto;background:var(--card);border-radius:20px;box-shadow:var(--edge);padding:clamp(20px,5vw,52px)}
.meta{color:var(--mut);font-size:15px;margin-bottom:12px}
.body{margin-top:20px}
.body :deep(h2){margin:36px 0 10px;font-size:25px}.body :deep(h3){margin:24px 0 6px;font-size:19px}
.body :deep(h2 a),.body :deep(h3 a){color:inherit;text-decoration:none}
.body :deep(p){margin:0 0 14px}.body :deep(ul),.body :deep(ol){padding-left:24px;margin:0 0 16px}.body :deep(li){margin-bottom:6px}
</style>
