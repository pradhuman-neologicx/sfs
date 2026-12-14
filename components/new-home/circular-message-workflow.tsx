"use client";

import { ZoomIn } from "lucide-react";
import { extractStrapiMediaList, getStrapiMediaUrl } from "@/lib/strapi";
import { extractPlainText } from "@/lib/strapi-rich-text";
import { renderStrapiRichText } from "@/lib/strapi-rich-text-renderer";

interface WorkflowCard {
  id?: string | number;
  StepsDetail?: unknown[];
  Image?: unknown;
  StepsImage?: unknown;
}

interface WorkflowGroup {
  id?: string | number;
  Heading?: string;
  Discription?: string;
  StepsCard?: WorkflowCard[];
}

interface CircularMessageWorkflowProps {
  stepsGroups: WorkflowGroup[];
  onZoom: (image: { src: string; title: string }) => void;
}

export default function CircularMessageWorkflow({ stepsGroups, onZoom }: CircularMessageWorkflowProps) {
  return (
    <>
          {/* Section 4: Practical Walkthrough & Workflow Sections (StepsToResult from Strapi) */}
          {stepsGroups.map((stepsSection, sIdx) => {
            const stepsHeading = stepsSection?.Heading?.trim() || "";
            const stepsDescription = stepsSection?.Discription?.trim() || "";
            const stepsCards = stepsSection?.StepsCard || [];

            if (stepsCards.length === 0) return null;

            return (
              <section
                key={stepsSection.id || sIdx}
                className={`w-full py-margin-lg ${
                  sIdx % 2 === 0 ? "bg-surface-container-low" : "bg-surface"
                }`}
                id={`walkthrough-${sIdx}`}
              >
                <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                  <div className="flex flex-col gap-space-xs max-w-3xl">
                    <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                      PRACTICAL WALKTHROUGH & WORKFLOW
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                      {stepsHeading}
                    </h2>
                    {stepsDescription && (
                      <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed whitespace-pre-line">
                        {stepsDescription}
                      </p>
                    )}
                  </div>

                  {/* Step Cards Stack */}
                  <div className="flex flex-col gap-gutter-lg">
                    {stepsCards.map((card, idx) => {
                      const isEven = idx % 2 === 0;
                      const details = card.StepsDetail || [];
                      const rawStepTitle =
                        details.length > 0
                          ? extractPlainText(details[0]).trim()
                          : `Step ${idx + 1}`;
                      const stepTitle = rawStepTitle.replace(
                        /^Step\s*\d+\s*:\s*/i,
                        ""
                      );
                      const stepDescBlocks = details.slice(1);
                      const stepMediaList = extractStrapiMediaList(card.Image || card.StepsImage);
                      const hasMedia = stepMediaList.length > 0;
                      const hasMultipleMedia = stepMediaList.length > 1;

                      return (
                        <div
                          key={card.id || idx}
                          className={`p-space-xl rounded-xl bg-surface-container-lowest shadow-sm ${
                            hasMedia
                              ? "grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center"
                              : "flex flex-col"
                          } border border-surface-container`}
                        >
                          <div
                            className={`${
                              hasMedia
                                ? `lg:col-span-7 flex flex-col gap-space-md ${
                                    isEven ? "order-1" : "order-1 lg:order-2"
                                  }`
                                : "w-full flex flex-col gap-space-md"
                            }`}
                          >
                            <div className="flex items-center gap-space-sm">
                              <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">
                                {idx + 1}
                              </span>
                              <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">
                                Step {idx + 1}
                              </span>
                            </div>
                            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                              {stepTitle}
                            </h3>
                            {stepDescBlocks.length > 0 && (
                              <div className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                {renderStrapiRichText(stepDescBlocks)}
                              </div>
                            )}
                          </div>

                          {/* Step Media: Strapi Image Media (Single or Multiple with click-to-zoom) - only if uploaded */}
                          {hasMedia && (
                            <div
                              className={`lg:col-span-5 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center ${
                                isEven ? "order-2" : "order-2 lg:order-1"
                              }`}
                            >
                              {stepMediaList.length === 1 ? (
                                <div
                                  onClick={() =>
                                    onZoom({
                                      src: getStrapiMediaUrl(stepMediaList[0].url),
                                      title: stepMediaList[0].alt || stepTitle,
                                    })
                                  }
                                  className="group relative cursor-pointer w-full flex items-center justify-center"
                                  title="Click to view full image"
                                >
                                  <img
                                    src={getStrapiMediaUrl(stepMediaList[0].url)}
                                    alt={stepMediaList[0].alt || stepTitle}
                                    className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container transition-transform duration-300 group-hover:scale-[1.01]"
                                  />
                                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg pointer-events-none">
                                    <span className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md">
                                      <ZoomIn className="w-3.5 h-3.5 text-primary" /> Full View
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <div className="grid grid-cols-2 gap-2.5 w-full">
                                  {stepMediaList.map((imgItem, imgIdx) => {
                                    const imgUrl = getStrapiMediaUrl(imgItem.url);
                                    return (
                                      <div
                                        key={imgItem.id ?? imgIdx}
                                        onClick={() =>
                                          onZoom({
                                            src: imgUrl,
                                            title: `${stepTitle} (Image ${imgIdx + 1} of ${stepMediaList.length})`,
                                          })
                                        }
                                        className="group relative cursor-pointer overflow-hidden rounded-lg bg-surface-container-lowest border border-surface-container p-1 flex items-center justify-center shadow-xs hover:border-primary/50 transition-all"
                                        title="Click to view full image"
                                      >
                                        <img
                                          src={imgUrl}
                                          alt={imgItem.alt || `${stepTitle} - ${imgIdx + 1}`}
                                          className="w-full h-auto max-h-48 sm:max-h-60 object-contain rounded transition-transform duration-300 group-hover:scale-[1.02]"
                                        />
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded pointer-events-none">
                                          <span className="px-2 py-0.5 rounded-full bg-black/75 text-white text-[11px] font-semibold flex items-center gap-1">
                                            <ZoomIn className="w-3.5 h-3.5 text-primary" /> Zoom
                                          </span>
                                        </div>
                                        <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/65 text-white text-[10px] font-mono pointer-events-none">
                                          {imgIdx + 1}/{stepMediaList.length}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}
    </>
  );
}

