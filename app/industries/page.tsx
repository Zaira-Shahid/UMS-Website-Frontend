import { PageBanner } from "@/components/ui/PageBanner";
import { SectorSection } from "@/components/industries/SectorSection";
import { SectorSwitcher } from "@/components/industries/SectorSwitcher";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries } from "@/content/industries";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "MEP challenges in healthcare, retail, residential, hospitality, institutional and industrial buildings, and the disciplines that matter most in each.",
  path: "/industries",
});

const sectors = industries.map((i) => ({ id: i.slug, label: i.name }));

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
      <PageBanner title="Industries" intro="Six sectors with very different engineering demands, and the disciplines that matter most in each." crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} titleId="industries-title" />
      <SectorSwitcher sectors={sectors} />
      {industries.map((i, idx) => (
        <SectorSection key={i.slug} industry={i} index={idx} />
      ))}
    </>
  );
}
