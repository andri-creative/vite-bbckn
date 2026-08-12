import DetailCerti from "@/components/work/DetailCerti";

interface DetailCertiPageProps {
  slug: string;
}

export default function DetailCertiPage({ slug }: DetailCertiPageProps) {
  return (
    <div className="w-full min-h-screen bg-[var(--bg)]">
      <DetailCerti slug={slug} />
    </div>
  );
}
