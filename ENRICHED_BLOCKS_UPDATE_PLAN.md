# Enriched Blocks Update Plan for CompanyDataBlocks.tsx

## Overview
This document outlines the changes needed to display enriched blocks with green styling and "+  new fields" notation in the side menu.

## Visual Style Required
Based on the provided screenshot, enriched blocks should have:
1. **Green circle indicator** (●) before the block name
2. **Block name in green color** (#10B981 or similar green)
3. **"X+ new fields" text in green** below the block name
4. Smaller font size for the field count text

## Blocks to Update with Enriched Status

### BRAEFORGE LIMITED Company
All blocks listed below should be marked as enriched blocks:

| Block Name | Field Count | Display Text |
|------------|-------------|--------------|
| Company Identification | 3+ new fields | `3+ new fields` |
| Company Official Register Data | 3+ new fields | `3+ new fields` |
| Payment Experience | 32+ new fields | `32+ new fields` |
| Economic Activities | 1+ new field | `1+ new field` |
| Parent Company | 2+ new fields | `2+ new fields` |
| Board Composition | 102+ new fields | `102+ new fields` |
| Bankruptcies | 5+ new fields | `5+ new fields` |
| Bankruptcies as Creditor | 2+ new fields | `2+ new fields` |
| Group | 28+ new fields | `28+ new fields` |
| Employees | 8+ new fields | `8+ new fields` |
| Shareholder | 12+ new fields | `12+ new fields` |

## Implementation Pattern

### Menu Item Structure (Example)
```tsx
// For enriched blocks
<button
  onClick={() => setSelectedBlock('company-identification')}
  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors w-full text-left"
>
  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
    <div className="w-3 h-3 rounded-full bg-green-600"></div>
  </div>
  <div className="flex-1">
    <div className="text-green-600" style={{ fontSize: '14px', fontWeight: '500' }}>
      Company Identification
    </div>
    <div className="text-green-600" style={{ fontSize: '12px' }}>
      3+ new fields
    </div>
  </div>
</button>
```

### For "Enriched Block" Label
Some blocks may also need to display "Enriched Block" label in the content area:
```tsx
<div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
  Enriched Block
</div>
```

## Color Specifications
- **Green for enriched**: `#10B981` (green-600) or `#059669` (green-700)
- **Background green**: `#D1FAE5` (green-100) or `#ECFDF5` (green-50)
- **Circle indicator**: Outer circle with green-100 background, inner circle with green-600 background

## Next Steps
1. Locate the menu rendering section in CompanyDataBlocks.tsx
2. Update each menu item to include enriched status
3. Add green circle indicators
4. Add field count displays
5. Update color classes
6. Test with BRAEFORGE LIMITED company data
