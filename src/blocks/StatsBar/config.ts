import type { Block } from 'payload'

export const StatsBar: Block = {
  slug: 'statsBar',
  interfaceName: 'StatsBarBlock',
  fields: [
    {
      name: 'stats',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    {
      name: 'backgroundColor',
      type: 'select',
      defaultValue: 'gold',
      options: [
        { label: 'Accent', value: 'gold' },
        { label: 'Primary', value: 'navy' },
        { label: 'White', value: 'white' },
        { label: 'Light Gray', value: 'lightGray' },
      ],
    },
  ],
  labels: {
    plural: 'Stats Bars',
    singular: 'Stats Bar',
  },
}
