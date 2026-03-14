import {defineConfig} from 'sanity'
import {visionTool} from '@sanity/vision'
import {structureTool} from 'sanity/structure'

import {schema} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'

// Use the ENV variables here too!
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'pu4x9ubl'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'life'

export default defineConfig({
  title: 'Life Between the Sticks',
  projectId,
  dataset,
  plugins: [
    structureTool({structure}),
    visionTool({defaultApiVersion: '2024-01-01'}),
  ],
  schema,
})