import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const CardGrid: Block = {
  slug: 'cardGrid',
  interfaceName: 'CardGridBlock',
  fields: [
    {
      name: 'introContent',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'serviceCards',
      options: [
        { label: 'Service Cards', value: 'serviceCards' },
        { label: 'Numbered Steps', value: 'numberedSteps' },
        { label: 'Info Cards', value: 'infoCards' },
      ],
    },
    {
      name: 'cards',
      type: 'array',
      minRows: 1,
      admin: { initCollapsed: true },
      fields: [
        { name: 'icon', type: 'text' },
        { name: 'number', type: 'number' },
        { name: 'title', type: 'text', required: true },
        {
          name: 'description',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => [
              ...rootFeatures,
              FixedToolbarFeature(),
              InlineToolbarFeature(),
            ],
          }),
        },
        { name: 'enableLink', type: 'checkbox' },
        {
          name: 'linkUrl',
          type: 'text',
          admin: { condition: (_data, siblingData) => Boolean(siblingData?.enableLink) },
        },
        {
          name: 'linkLabel',
          type: 'text',
          admin: { condition: (_data, siblingData) => Boolean(siblingData?.enableLink) },
        },
      ],
    },
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      options: [
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
      ],
    },
    {
      name: 'backgroundColor',
      type: 'select',
      defaultValue: 'white',
      options: [
        { label: 'Accent', value: 'gold' },
        { label: 'Primary', value: 'navy' },
        { label: 'White', value: 'white' },
        { label: 'Light Gray', value: 'lightGray' },
      ],
    },
  ],
  labels: {
    plural: 'Card Grids',
    singular: 'Card Grid',
  },
}
