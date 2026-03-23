import { defineCollection, z } from 'astro:content'

const projects = defineCollection({
  type: 'data',
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      /** Path to the media file under /public — e.g. "/projects/my-project/preview.mp4" */
      media: z.string(),
      mediaType: z.enum(['mp4', 'gif']),
      /** External live site URL. At least one of url or repo must be provided. */
      url: z.string().url().optional(),
      /** GitHub (or other) repository URL. */
      repo: z.string().url().optional(),
      status: z.enum(['active', 'wip', 'archived']),
      /** Lower numbers appear first in the grid. */
      order: z.number().default(0),
    })
    .refine((d) => d.url !== undefined || d.repo !== undefined, {
      message: 'A project must have at least a url or a repo',
    }),
})

export const collections = { projects }
