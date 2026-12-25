import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: { include: 'blog/*.md', prefix: '/post' },
      schema: z.object({
        seoTitle: z.string(),
        author: z.string(),
        published: z.string(),
        updated: z.string(),
      }),
    }),
  },
})
