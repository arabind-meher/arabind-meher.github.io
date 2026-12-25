import { getCollection, getEntry } from 'astro:content';

// Only the file names are used, to see which PDFs exist.
const publicPdfs = import.meta.glob('/public/*.pdf');

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/data/site.yaml must have a top-level "site:" key');
  const { resume, ...site } = entry.data;
  return { ...site, resume: resume && `/public${resume}` in publicPdfs ? resume : undefined };
}

/** Projects that are not drafts, by `order`. */
export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Posts that are not drafts, newest first. */
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
