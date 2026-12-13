import { Icon } from "@iconify/react";
import { motion, useTransform } from "motion/react";
import { useSectionProgress } from "../../hooks/useSectionProgress";
import { CardBody, CardContainer, CardItem } from "../ui/3d-card";
import { getGlowingEdgeProps } from "../../hooks/useGlowingEdge";
import { GlowingEdgeLayers } from "../ui/GlowingEdge";
import { pdfItems } from "../../data/certificates";
import { useAchievements } from "../../hooks/useAchievement";
import { Link } from "@tanstack/react-router";
import { getPdfEmbedUrl } from "../admin/project/utils";

export default function WorkCerti() {
  const { ref, progress } = useSectionProgress();
  const opacity = useTransform(progress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const y = useTransform(progress, [0, 0.2, 0.8, 1], [30, 0, 0, -30]);

  const { data: realAchievements } = useAchievements();

  const displayItems =
    realAchievements && realAchievements.length > 0
      ? [...realAchievements]
          .sort((a, b) => {
            // Pinned items first
            if (Boolean(a.pinned) !== Boolean(b.pinned)) {
              return a.pinned ? -1 : 1;
            }
            // Sort by value (nomer urut) if present
            const valA = a.value !== undefined ? Number(a.value) : Infinity;
            const valB = b.value !== undefined ? Number(b.value) : Infinity;
            return valA - valB;
          })
          .map((item) => ({
            id: item._id || item.id || String(item.slug || ""),
            slug: String(item.slug || item._id || item.id || ""),
            certificateTitle: item.title || item.certificateTitle || "",
            issuer: item.issuer || "",
            issueDate: item.issueDate || "",
            category: item.category || "Certificate",
            level: item.level || "National",
            certificateImage: item.image || item.certificateImage || "",
            pinned: Boolean(item.pinned),
            value: item.value,
          }))
      : pdfItems.map((item) => ({
          ...item,
          pinned: false,
        }));

  return (
    <>
      <section
        ref={ref}
        id="certificates"
        className="relative w-full min-h-screen flex flex-col items-center justify-start px-4 sm:px-8 pt-24 sm:pt-28 pb-24 overflow-hidden bg-[var(--bg)]"
      >
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[20%] left-[10%] w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[150px]" />
        </div>

        <motion.div
          style={{ opacity, y }}
          className="max-w-[1400px] w-full relative z-10 flex flex-col gap-10"
        >
          {/* Header Section */}
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--accent-bg)]/50 backdrop-blur-md text-[var(--accent)] text-[11px] font-bold tracking-widest uppercase mb-3 shadow-md"
            >
              <Icon icon="ph:seal-check-fill" className="w-3.5 h-3.5" />
              Credentials & Honors
            </motion.div>
            <h2 className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[var(--text-h)] to-[var(--text-h)]/50 tracking-tight mb-3 leading-tight">
              Achievements
            </h2>
            <p className="text-[var(--text)] opacity-70 text-sm sm:text-base max-w-xl leading-relaxed font-medium">
              Validating professional skills, achievements, and commitment to
              continuous learning.
            </p>
          </div>

          {/* 3D Cards Grid: Desktop (xl) 4, Tablet (md) 3, Mobile 1 */}
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 w-full pt-2">
            {displayItems.map((item) => {
              const isPdf =
                item.certificateImage?.toLowerCase().endsWith(".pdf") ||
                item.certificateImage?.includes(".pdf");

              return (
                <CardContainer key={item.id} className="inter-var w-full">
                  <CardBody
                    {...getGlowingEdgeProps("#f59e0b")}
                    className="glow-edge-host bg-[var(--accent-bg)]/70 backdrop-blur-xl relative group/card hover:shadow-2xl hover:shadow-amber-500/10 border border-[var(--border)] w-full h-auto rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 gap-3"
                  >
                    <GlowingEdgeLayers />
                    {/* Preview Frame (Dynamic for PDF or Image) */}
                    <CardItem translateZ="40" className="w-full">
                      <div className="relative w-full aspect-[1.41/1] rounded-xl overflow-hidden bg-[var(--accent-bg)] border border-[var(--border)] shadow-sm group/banner">
                        {item.pinned && (
                          <div
                            title="Pinned"
                            className="absolute top-2 left-2 p-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 z-10 shadow-sm flex items-center justify-center backdrop-blur-md"
                          >
                            <Icon
                              icon="ph:push-pin-fill"
                              className="w-2.5 h-2.5 text-amber-400"
                            />
                          </div>
                        )}

                        {isPdf ? (
                          <div className="w-full h-full overflow-hidden bg-white relative">
                            <iframe
                              src={getPdfEmbedUrl(item.certificateImage)}
                              title={item.certificateTitle}
                              className="w-[125%] h-[135%] -mt-[15%] -ml-[12.5%] border-none pointer-events-none select-none"
                            />
                          </div>
                        ) : (
                          <img
                            src={item.certificateImage}
                            alt={item.certificateTitle}
                            className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                          />
                        )}

                        <div
                          title={isPdf ? "PDF Document" : "Image File"}
                          className={`absolute top-2 right-2 p-1 rounded-md text-[9px] font-bold font-mono flex items-center justify-center z-10 shadow-sm border backdrop-blur-md ${
                            isPdf
                              ? "bg-red-500/10 border-red-500/20 text-red-400"
                              : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                          }`}
                        >
                          <Icon
                            icon={isPdf ? "ph:file-pdf-fill" : "ph:image-fill"}
                            className="w-2.5 h-2.5"
                          />
                        </div>
                      </div>
                    </CardItem>

                    {/* Category & Level Badges */}
                    <div className="flex items-center justify-between gap-2 w-full min-w-0 pt-0.5">
                      <CardItem
                        translateZ="25"
                        className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 max-w-[110px] truncate"
                      >
                        {item.category}
                      </CardItem>

                      <CardItem
                        translateZ="20"
                        className="text-[9px] text-[var(--text)] opacity-60 font-medium flex items-center gap-1 shrink-0"
                      >
                        <Icon
                          icon="ph:globe-bold"
                          className="w-2.5 h-2.5 text-amber-500"
                        />
                        {item.level}
                      </CardItem>
                    </div>

                    {/* Certificate Title */}
                    <CardItem
                      translateZ="30"
                      className="text-sm font-bold text-[var(--text-h)] group-hover/card:text-amber-400 transition-colors leading-snug line-clamp-2"
                    >
                      <Link to="/certificate/$id" params={{ id: item.slug }}>
                        {item.certificateTitle}
                      </Link>
                    </CardItem>

                    {/* ISSUED BY & Issue Date (Auto Truncated) */}
                    <CardItem
                      as="div"
                      translateZ="20"
                      className="flex items-center gap-2 text-[11px] text-[var(--text)] opacity-70 w-full min-w-0"
                    >
                      <div className="flex items-center gap-1.5 min-w-0 flex-1">
                        <Icon
                          icon="ph:buildings-bold"
                          className="w-3.5 h-3.5 text-amber-500 shrink-0"
                        />
                        <span
                          className="font-medium truncate"
                          title={item.issuer}
                        >
                          {item.issuer}
                        </span>
                      </div>
                      <span className="shrink-0 opacity-40">•</span>
                      <div className="flex items-center gap-1 shrink-0 text-[10px] opacity-80">
                        <Icon
                          icon="ph:calendar-blank-bold"
                          className="w-3 h-3"
                        />
                        <span>{item.issueDate}</span>
                      </div>
                    </CardItem>

                    {/* Card Action Footer */}
                    <CardItem
                      translateZ="15"
                      className="flex items-center gap-2 pt-3 border-t border-[var(--border)] w-full min-w-0 mt-1"
                    >
                      <Link
                        to="/certificate/$id"
                        params={{ id: item.slug }}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl bg-[var(--bg)] hover:bg-[var(--accent-bg)] text-[var(--text)] border border-[var(--border)] text-[11px] font-bold transition-all duration-200"
                      >
                        <Icon
                          icon="ph:info-bold"
                          className="w-3.5 h-3.5 text-amber-500"
                        />
                        Details
                      </Link>

                      <a
                        href={item.certificateImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-white border border-amber-500/20 text-[11px] font-bold transition-all duration-200 shadow-sm hover:shadow-amber-500/20 active:scale-95"
                      >
                        <Icon
                          icon={isPdf ? "ph:file-pdf-bold" : "ph:image-bold"}
                          className="w-3.5 h-3.5"
                        />
                        {isPdf ? "Open PDF" : "View File"}
                      </a>
                    </CardItem>
                  </CardBody>
                </CardContainer>
              );
            })}
          </div>
        </motion.div>
      </section>
    </>
  );
}
