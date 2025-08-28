export interface StrapiContactBusinessHours {
  id: number;
  documentId: string;
  title: string;
  lines: string; // newline-separated list
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface ContactBusinessHours {
  title: string;
  lines: string[];
}

export function transformStrapiContactBusinessHours(data: StrapiContactBusinessHours): ContactBusinessHours {
  const list = (data.lines || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean)
  return {
    title: data.title || 'Business Hours',
    lines: list.length > 0 ? list : ['Sunday - Thursday: 9:00 AM - 6:00 PM', 'Friday - Saturday: Closed'],
  }
}
