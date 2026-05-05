# Ayushi Project Folder

This folder contains:
- semantic + component mode-aware theme tokens (`light` and `dark`)
- JSX implementation of `ProjectDetailsPanel` with explicit content slots
- `TOKEN_GAPS.md` for missing semantic token recommendations
- rebuilt Figma reference file link

## Files
- `theme/project-details.theme.json`
- `theme/applyTheme.js`
- `src/ProjectDetailsPanel.jsx`
- `src/ProjectDetailsPanel.css`
- `TOKEN_GAPS.md`

## Figma (rebuilt)
- `https://www.figma.com/design/lNqFuDe7aK8z8ZzknyQtgR`

## Implementation rules followed
- component consumes semantic/component tokens only
- no primitive token usage at component level
- explicit slot props for content areas (`headerSlot`, `bookmarkActionsSlot`, `briefActionsSlot`, `filesSlot`, `aiSummarySlot`, `emptyStateSlot`)
- variant prop (`statusVariant`) for multi-state rendering
- boolean toggles (`showAddBookmark`, `isEditing`) for binary behavior
- mode prop (`mode`) applies light/dark variable modes
