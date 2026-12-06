import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import schemaTypes from './schemas/schema'

// Keep the existing project and dataset so upgrading does not move content.
export default defineConfig({
  name: 'default',
  title: 'Portfolio',
  projectId: '5aijr8b2',
  dataset: 'production',
  plugins: [structureTool(), ...(import.meta.env.DEV ? [visionTool()] : [])],
  schema: {types: schemaTypes},
})
