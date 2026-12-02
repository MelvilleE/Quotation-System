import UnifiedQuotationAppClassic from "@/components/quotation/UnifiedQuotationAppClassic";

export default async function UnifiedLoftPage({ searchParams }: { searchParams: Promise<{ quote?: string | string[] }> }) {
  const { quote } = await searchParams;
  const quoteId = typeof quote === "string" ? quote : undefined;
  return <UnifiedQuotationAppClassic key={quoteId} initialQuoteId={quoteId} type="loft" />;
}
