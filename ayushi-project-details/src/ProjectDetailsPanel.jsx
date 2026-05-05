import React, { useEffect, useMemo } from "react";
import "./ProjectDetailsPanel.css";
import { applyProjectDetailsTheme } from "../theme/applyTheme";

const STATUS_VARIANT_CLASS = {
  success: "pd-badge--success",
  warning: "pd-badge--warning",
  info: "pd-badge--info",
  default: "pd-badge--default",
};

const normalizeProgress = (value) => {
  const numericValue = Number(value);
  if (Number.isNaN(numericValue)) return 0;
  if (numericValue < 0) return 0;
  if (numericValue > 100) return 100;
  return numericValue;
};

const PlusIcon = () => (
  <svg className="pd-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const PencilIcon = () => (
  <svg className="pd-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m18 2 4 4-14 14H4v-4z" />
    <path d="M14 6l4 4" />
  </svg>
);

/**
 * @typedef {{
 *   id: string;
 *   label: React.ReactNode;
 *   icon?: React.ReactNode;
 *   disabled?: boolean;
 * }} TabDefinition
 */

/**
 * @typedef {{
 *   heading: React.ReactNode;
 *   paragraphs?: React.ReactNode[];
 *   bulletItems?: React.ReactNode[];
 * }} BriefSection
 */

/**
 * @param {{
 *   mode?: "light" | "dark";
 *   panelTitle: React.ReactNode;
 *   statusVariant: "success" | "warning" | "info" | "default";
 *   statusLabel: React.ReactNode;
 *   progressPercent: number;
 *   firstDraftLabel: React.ReactNode;
 *   firstDraftValue: React.ReactNode;
 *   finalDueLabel: React.ReactNode;
 *   finalDueValue: React.ReactNode;
 *   bookmarksTitle: React.ReactNode;
 *   bookmarks: React.ReactNode[];
 *   showAddBookmark?: boolean;
 *   onAddBookmark?: () => void;
 *   tabs: TabDefinition[];
 *   activeTabId: string;
 *   onTabChange?: (tabId: string) => void;
 *   briefTitle: React.ReactNode;
 *   briefSections: BriefSection[];
 *   filesSlot?: React.ReactNode;
 *   aiSummarySlot?: React.ReactNode;
 *   onEditBrief?: () => void;
 *   isEditing?: boolean;
 *   headerSlot?: React.ReactNode;
 *   bookmarkActionsSlot?: React.ReactNode;
 *   briefActionsSlot?: React.ReactNode;
 *   emptyStateSlot?: React.ReactNode;
 * }} props
 */
export default function ProjectDetailsPanel(props) {
  const {
    mode = "light",
    panelTitle,
    statusVariant,
    statusLabel,
    progressPercent,
    firstDraftLabel,
    firstDraftValue,
    finalDueLabel,
    finalDueValue,
    bookmarksTitle,
    bookmarks,
    showAddBookmark = true,
    onAddBookmark,
    tabs,
    activeTabId,
    onTabChange,
    briefTitle,
    briefSections,
    filesSlot,
    aiSummarySlot,
    onEditBrief,
    isEditing = false,
    headerSlot,
    bookmarkActionsSlot,
    briefActionsSlot,
    emptyStateSlot,
  } = props;

  const normalizedPercent = useMemo(
    () => normalizeProgress(progressPercent),
    [progressPercent]
  );

  useEffect(() => {
    applyProjectDetailsTheme({ mode });
  }, [mode]);

  const activeTab = tabs.find((tab) => tab.id === activeTabId);
  const resolvedStatusClass = STATUS_VARIANT_CLASS[statusVariant] || STATUS_VARIANT_CLASS.default;

  return (
    <section
      className="pd-panel"
      aria-label={typeof panelTitle === "string" ? panelTitle : "project-details-panel"}
      style={{ "--pd-progress-percent": normalizedPercent }}
    >
      <header className="pd-section pd-section--status">
        <h1 className="pd-title">{panelTitle}</h1>
        {headerSlot}

        <div className="pd-status">
          <div className="pd-status-row">
            <span className={`pd-badge ${resolvedStatusClass}`}>
              <span className="pd-badge__dot" aria-hidden="true" />
              <span>{statusLabel}</span>
            </span>
            <p className="pd-percent">{`${normalizedPercent}%`}</p>
          </div>

          <div className="pd-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={normalizedPercent}>
            <div className="pd-progress__fill" />
            <div className="pd-progress__knob" />
          </div>

          <div className="pd-date-row">
            <span className="pd-date">
              <span className="pd-date__label">{firstDraftLabel}</span>
              <strong className="pd-date__value">{firstDraftValue}</strong>
            </span>
            <span className="pd-date">
              <span className="pd-date__label">{finalDueLabel}</span>
              <strong className="pd-date__value">{finalDueValue}</strong>
            </span>
          </div>
        </div>
      </header>

      <section className="pd-section pd-section--bookmarks">
        <div className="pd-head-row">
          <h2 className="pd-title">{bookmarksTitle}</h2>
          <span>
            {bookmarkActionsSlot}
            {showAddBookmark && (
              <button className="pd-icon-button" type="button" onClick={onAddBookmark} aria-label="Add bookmark">
                <PlusIcon />
              </button>
            )}
          </span>
        </div>
        <ul className="pd-bookmark-list">
          {bookmarks.map((bookmark, index) => (
            <li className="pd-bookmark-item" key={`bookmark-${index}`}>
              {bookmark}
            </li>
          ))}
        </ul>
      </section>

      <section className="pd-section pd-section--body">
        <div className="pd-tabs" role="tablist" aria-label="Project content tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="pd-tab"
              role="tab"
              disabled={tab.disabled}
              aria-selected={tab.id === activeTabId}
              onClick={() => onTabChange?.(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab?.id === "brief" && (
          <article className="pd-panel-content" data-editing={isEditing}>
            <div className="pd-head-row">
              <h2 className="pd-title">{briefTitle}</h2>
              <span>
                {briefActionsSlot}
                <button className="pd-icon-button" type="button" onClick={onEditBrief} aria-label="Edit brief">
                  <PencilIcon />
                </button>
              </span>
            </div>

            <div className="pd-text-block">
              {briefSections.map((section, index) => (
                <section key={`brief-section-${index}`}>
                  <h3 className="pd-text-heading">{section.heading}</h3>
                  {(section.paragraphs || []).map((paragraph, paragraphIndex) => (
                    <p className="pd-text-paragraph" key={`paragraph-${index}-${paragraphIndex}`}>
                      {paragraph}
                    </p>
                  ))}
                  {(section.bulletItems || []).length > 0 && (
                    <ul className="pd-text-list">
                      {section.bulletItems.map((item, itemIndex) => (
                        <li key={`bullet-${index}-${itemIndex}`}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        )}

        {activeTab?.id === "files" && <article className="pd-panel-content">{filesSlot}</article>}
        {activeTab?.id === "ai" && <article className="pd-panel-content">{aiSummarySlot}</article>}
        {!activeTab && <article className="pd-panel-content">{emptyStateSlot}</article>}
      </section>
    </section>
  );
}
