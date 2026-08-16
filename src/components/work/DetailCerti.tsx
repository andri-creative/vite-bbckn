import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link } from "@tanstack/react-router";
import { pdfItems } from "@/data/certificates";
import { usePdfPageCount } from "@/hooks/usePdfPageCount";
import { useAchievementById } from "@/hooks/useAchievement";
import { motion, AnimatePresence } from "motion/react";
import { getPdfEmbedUrl } from "@/components/admin/project/utils";

interface DetailCertiProps {
  slug: string;
}

export default function DetailCerti({ slug }: DetailCertiProps) {
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. Search item in local pdfItems
  const localItem = pdfItems.find(
    (cert) => cert.slug === slug || String(cert.id) === String(slug)
  );

  // 2. Fallback to API/Backend search if not found locally
  const { data: apiItem, isLoading: isApiLoading } = useAchievementById(
    !localItem ? slug : ""
  );

  // Normalized item structure
  const item =
    localItem ||
    (apiItem
      ? {
          id: apiItem._id || apiItem.id,
          slug: apiItem.slug || apiItem._id,
          certificateTitle: apiItem.title || apiItem.certificateTitle,
          issuer: apiItem.issuer,
          issueDate: apiItem.issueDate,
          category: apiItem.category,
          level: apiItem.level,
          credentialLabel:
            apiItem.credentialLabel || apiItem.label || "CREDENTIAL",
          certificateImage: apiItem.image || apiItem.certificateImage,
          tagsAndSkills: apiItem.tags || apiItem.tagsAndSkills || [],
          credentialDescription:
            apiItem.description || apiItem.credentialDescription || "",
        }
      : null);

  const isPdf =
    item?.certificateImage?.toLowerCase().endsWith(".pdf") ||
    item?.certificateImage?.includes(".pdf");

  // Automatically count PDF pages
  const pageCount = usePdfPageCount(isPdf ? item?.certificateImage || "" : "");
  const pageNumbers = Array.from(
    { length: Math.max(1, pageCount) },
    (_, i) => i + 1
  );

  if (isApiLoading && !localItem) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <Icon
          icon="ph:spinner-bold"
          className="w-10 h-10 text-[var(--accent)] animate-spin mb-4"
        />
        <p className="text-[var(--text)] opacity-60 text-sm font-medium">
          Loading certificate details...
        </p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <Icon
          icon="ph:file-dashed-bold"
          className="w-16 h-16 text-[var(--text)] opacity-30 mb-4"
        />
        <h1 className="text-2xl font-bold text-[var(--text-h)] mb-2">
          Certificate Not Found
        </h1>
        <p className="text-[var(--text)] opacity-60 mb-6 text-sm">
          The certificate with identifier "{slug}" could not be found.
        </p>
        <Link
          to="/certificates"
          className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-white text-xs font-bold tracking-widest uppercase hover:shadow-lg transition-all"
        >
          Back to Certificates
        </Link>
      </div>
    );
  }

  // Citation String Format
  const citationText = `${item.issuer} (${item.issueDate}). ${item.certificateTitle}. Credential ID: ${item.credentialLabel}`;

  const handleCopyCitation = () => {
    navigator.clipboard.writeText(citationText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <main className="w-full min-h-screen bg-[var(--bg)] text-[var(--text)] pt-24 pb-24 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
          {/* Back Button */}
          <div>
            <Link
              to="/certificates"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-bg)]/80 hover:bg-[var(--accent-bg)] border border-[var(--border)] text-xs font-bold uppercase tracking-wider text-[var(--text-h)] transition-all shadow-sm hover:translate-x-1"
            >
              <Icon icon="ph:arrow-left-bold" className="w-4 h-4" />
              Back to Gallery
            </Link>
          </div>

          {/* Document Title */}
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-h)] uppercase tracking-tight leading-tight">
            {item.certificateTitle}
          </h1>

          {/* Main 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Metadata & Description */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              {/* Metadata Box */}
              <div className="p-6 rounded-2xl bg-[var(--accent-bg)]/60 backdrop-blur-xl border border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-[var(--text-h)]">
                    {item.issuer}
                  </h3>
                  <p className="text-xs text-[var(--text)] opacity-60 font-medium">
                    {item.category} • {item.level} Level
                  </p>
                </div>

                <div className="flex items-center gap-6 text-xs border-t sm:border-t-0 sm:border-l border-[var(--border)] pt-4 sm:pt-0 sm:pl-6 w-full sm:w-auto">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text)] opacity-50">
                      PUBLISHED
                    </span>
                    <span className="font-semibold text-[var(--text-h)] flex items-center gap-1.5">
                      <Icon
                        icon="ph:calendar-blank-bold"
                        className="text-amber-500 w-3.5 h-3.5"
                      />
                      {item.issueDate}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text)] opacity-50">
                      CREDENTIAL ID
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-400 font-mono text-[11px] font-bold">
                      {item.credentialLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Credential Description */}
              <div className="flex flex-col gap-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--text-h)] flex items-center gap-2 border-b border-[var(--border)] pb-2">
                  <Icon icon="ph:info-bold" className="text-amber-500 w-4 h-4" />
                  Credential Description
                </h2>
                <div
                  className="text-sm sm:text-base leading-relaxed text-[var(--text)] opacity-85 prose prose-invert max-w-none pt-2 rich-text-content"
                  dangerouslySetInnerHTML={{ __html: item.credentialDescription || "<p>No description available.</p>" }}
                />
              </div>

              {/* Tags & Skills */}
              {item.tagsAndSkills && item.tagsAndSkills.length > 0 && (
                <div className="flex flex-col gap-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text)] opacity-50">
                    Skills & Topics
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.tagsAndSkills.map((tag: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-[var(--accent-bg)] border border-[var(--border)] text-xs font-semibold text-[var(--text-h)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Citation Format Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 via-indigo-950/20 to-transparent border border-purple-500/30 flex flex-col gap-4 shadow-md mt-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
                    Citation Format & Reference
                  </span>
                  <button
                    onClick={handleCopyCitation}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold transition-all shadow-sm active:scale-95"
                  >
                    <Icon
                      icon={copied ? "ph:check-bold" : "ph:copy-bold"}
                      className="w-3.5 h-3.5"
                    />
                    {copied ? "Copied!" : "Copy Citation"}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-white/10 font-mono text-xs text-purple-200 leading-relaxed break-all">
                  {citationText}
                </div>
              </div>
            </div>

            {/* Right Column: PDF Pages List & Main Action Buttons */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Pages Preview Stack */}
              <div className="flex flex-col gap-6">
                {pageNumbers.map((pageNum) => (
                  <div
                    key={pageNum}
                    className="relative w-full aspect-[1.41/1] rounded-2xl overflow-hidden bg-white border border-[var(--border)] shadow-xl group hover:border-amber-500/40 transition-all duration-300"
                  >
                    {isPdf ? (
                      <iframe
                        src={getPdfEmbedUrl(item.certificateImage || "")}
                        title={`${item.certificateTitle} - Page ${pageNum}`}
                        className="w-full h-full border-none pointer-events-none"
                      />
                    ) : (
                      <img
                        src={item.certificateImage}
                        alt={item.certificateTitle}
                        className="w-full h-full object-contain"
                      />
                    )}

                    <div className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/10 text-white text-xs font-semibold z-10 shadow-md">
                      {isPdf ? `Page ${pageNum}` : "Image Preview"}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-2">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all duration-200 active:scale-[0.98]"
                >
                  <Icon icon="ph:file-pdf-bold" className="w-5 h-5" />
                  View & Read Full PDF
                </button>

                <a
                  href={isPdf ? getPdfEmbedUrl(item.certificateImage || "") : item.certificateImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-2xl bg-[var(--accent-bg)]/80 hover:bg-[var(--accent-bg)] border border-[var(--border)] text-[var(--text-h)] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:border-[var(--accent)]"
                >
                  Open in New Tab
                  <Icon icon="ph:arrow-square-out-bold" className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Fullscreen PDF Modal Viewer */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col p-4 sm:p-6"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 text-white max-w-7xl w-full mx-auto">
              <div className="flex items-center gap-3">
                <Icon
                  icon={isPdf ? "ph:file-pdf-fill" : "ph:image-fill"}
                  className="w-6 h-6 text-amber-400"
                />
                <h3 className="text-base sm:text-lg font-bold truncate max-w-xl">
                  {item.certificateTitle}
                </h3>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
              >
                <Icon icon="ph:x-bold" className="w-4 h-4" />
                Close
              </button>
            </div>

            {/* Modal Content / Reader */}
            <div className="flex-1 w-full max-w-7xl mx-auto pt-4 overflow-hidden rounded-2xl">
              {isPdf ? (
                <iframe
                  src={getPdfEmbedUrl(item.certificateImage || "")}
                  title={item.certificateTitle}
                  className="w-full h-full border-none rounded-xl bg-neutral-900"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-neutral-950 rounded-xl p-4 overflow-auto">
                  <img
                    src={item.certificateImage}
                    alt={item.certificateTitle}
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
