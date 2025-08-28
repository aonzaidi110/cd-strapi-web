export interface StrapiQuoteContactInfo {
  id: number;
  documentId: string;
  title: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface QuoteContactInfo {
  title: string;
  description: string;
  phone: string;
  email: string;
  address: string;
}

export function transformStrapiQuoteContactInfo(data: StrapiQuoteContactInfo): QuoteContactInfo {
  return {
    title: data.title || 'Get Started',
    description: data.description || 'Fill out the form to provide us with details about your project. The more information you provide, the more accurate our quote will be.',
    phone: data.phone || '+966 59 876 9111',
    email: data.email || 'cdesign.ksa@gmail.com',
    address: data.address || '60 Street Front of ABYAT, Saudi Arabia',
  };
}
