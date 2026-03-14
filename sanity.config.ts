"use client";

import { defineConfig } from 'sanity'
import { visionTool } from '@sanity/vision'
import { structureTool } from 'sanity/structure'

import { schema } from './src/sanity/schemaTypes'
import { structure } from './src/sanity/structure'

import { generateMetaForPost } from './src/app/actions/seoAssistant'

const blocksToText = (blocks: any[]) => {
  if (!blocks) return ''
  if (typeof blocks === 'string') return blocks
  if (!Array.isArray(blocks)) return ''
  return blocks
    .map((block) => {
      if (block._type !== 'block' || !block.children) return ''
      return block.children.map((child: any) => child.text).join('')
    })
    .join('\n')
}

const SeoAssistantAction = (props: any) => {
  return {
    label: 'Generate SEO (AI)',
    onHandle: async () => {
      const currentDoc = props.draft || props.published;
      
      // Collect text from all potential content fields across different types
      const bodyText = blocksToText(currentDoc?.body);
      const opinionText = blocksToText(currentDoc?.opinion);
      const contentText = typeof currentDoc?.content === 'string' ? currentDoc?.content : blocksToText(currentDoc?.content);
      const bioText = blocksToText(currentDoc?.bio);

      // Combine them so the AI sees everything
      const plainText = `${bodyText} ${opinionText} ${contentText} ${bioText}`.trim();

      const targetId = props.draft ? `drafts.${props.id}` : props.id;

      const result = await generateMetaForPost(targetId, plainText);
      
      if (result.success) {
        alert('SEO Metadata generated and saved!');
      } else {
        alert(`SEO failed: ${result.error}`);
      }
    },
  }
}

export default defineConfig({
  basePath: '/studio', 
  title: 'Life Between the Sticks - Sanity Studio',
  projectId: 'pu4x9ubl',
  dataset: 'life',
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: '2024-03-11' }),
  ],
  schema,
  document: {
    actions: (prev, context) => {
      const seoTypes = ['news', 'analysis', 'opinion', 'post', 'profile'];
      if (seoTypes.includes(context.schemaType)) {
        return [SeoAssistantAction, ...prev];
      }
      return prev;
    },
  },
})