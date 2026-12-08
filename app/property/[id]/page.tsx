import { notFound } from "next/navigation";
import { getProperty, properties } from "@/lib/data";
import PropertyDetail from "@/components/PropertyDetail";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export default function PropertyPage({ params }: { params: { id: string } }) {
  const property = getProperty(params.id);
  if (!property) notFound();

  const related = properties
    .filter((p) => p.id !== property.id && p.type === property.type)
    .slice(0, 3);
  // Fallback to any other properties if not enough of the same type
  const fill = properties
    .filter((p) => p.id !== property.id && p.type !== property.type)
    .slice(0, 3 - related.length);
  const finalRelated = [...related, ...fill];

  return <PropertyDetail property={property} related={finalRelated} />;
}
