// Lexical JSON helpers for seed data

export function heading(text: string, tag: 'h1' | 'h2' | 'h3' | 'h4' = 'h2') {
  return {
    type: 'heading',
    children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text, version: 1 }],
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    tag,
    version: 1,
  }
}

export function paragraph(text: string) {
  return {
    type: 'paragraph',
    children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text, version: 1 }],
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    textFormat: 0,
    version: 1,
  }
}

export function boldParagraph(text: string) {
  return {
    type: 'paragraph',
    children: [{ type: 'text', detail: 0, format: 1, mode: 'normal', style: '', text, version: 1 }],
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    textFormat: 1,
    version: 1,
  }
}

export function bulletList(items: string[]) {
  return {
    type: 'list',
    children: items.map((item) => ({
      type: 'listitem',
      children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: item, version: 1 }],
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      value: 1,
      version: 1,
    })),
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    listType: 'bullet' as const,
    start: 1,
    tag: 'ul' as const,
    version: 1,
  }
}

export function richText(children: any[]) {
  return {
    root: {
      type: 'root',
      children,
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
    },
  }
}
