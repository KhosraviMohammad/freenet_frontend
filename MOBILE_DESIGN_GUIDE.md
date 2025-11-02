# 📱 Mobile Design Guide - Admin Panel

## Quick Reference for Responsive Patterns

### 🎯 Core Responsive Classes

#### Container Padding
```tsx
// Page containers
className="px-2 sm:px-0"

// Card/Section padding  
className="p-3 sm:p-4 md:p-6"

// Table cells
className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3"
```

#### Typography
```tsx
// Page titles
className="text-xl sm:text-2xl lg:text-3xl"

// Section titles
className="text-base sm:text-lg"

// Body text
className="text-xs sm:text-sm"

// Labels
className="text-xs sm:text-sm"
```

#### Spacing
```tsx
// Margins
className="mb-4 sm:mb-6 lg:mb-8"
className="mt-2 sm:mt-3 lg:mt-4"

// Gaps
className="gap-2 sm:gap-3 lg:gap-4"
className="gap-1 sm:gap-2" // for buttons
```

### 📊 Table Patterns

#### Table Wrapper
```tsx
<ResponsiveTable>
  <table className="w-full min-w-[600px]">
    {/* Minimum width prevents cramping */}
  </table>
</ResponsiveTable>
```

#### Table Headers
```tsx
<thead className="bg-gray-50 sticky top-0 z-10">
  <tr>
    <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs font-semibold text-right whitespace-nowrap">
      Header
    </th>
  </tr>
</thead>
```

#### Table Cells with Truncation
```tsx
<td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs">
  <span 
    className="block max-w-[120px] sm:max-w-[150px] lg:max-w-[200px] truncate" 
    title={fullText}
  >
    {fullText}
  </span>
</td>
```

### 🔘 Button Patterns

#### Primary Action Button (Page Header)
```tsx
<Button
  className="bg-gradient-to-r from-purple-600 to-blue-600 
             hover:from-purple-700 hover:to-blue-700 
             text-white flex items-center justify-center gap-2 
             w-full sm:w-auto"
  size="sm"
>
  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
  <span className="text-sm sm:text-base">Add Item</span>
</Button>
```

#### Table Action Buttons (Icon + Text)
```tsx
<Button 
  size="sm" 
  variant="outline"
  className="text-xs px-2 py-1 h-auto"
>
  <Edit className="w-3 h-3 sm:w-4 sm:h-4 sm:ml-1" />
  <span className="hidden sm:inline">Edit</span>
</Button>
```

#### Table Action Buttons (Icon Only on Mobile)
```tsx
<div className="flex gap-1 sm:gap-2 flex-wrap">
  <Button className="text-xs px-2 py-1 h-auto">
    Edit
  </Button>
  <Button className="text-xs px-2 py-1 h-auto hidden sm:inline-flex">
    Status
  </Button>
  <Button className="text-xs px-2 py-1 h-auto hidden lg:inline-flex">
    Advanced
  </Button>
</div>
```

### 📋 Form Patterns

#### Filter Section
```tsx
<div className="p-3 sm:p-4 border-b border-gray-200">
  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
    {/* Search input - full width on mobile */}
    <div className="flex-1 min-w-full sm:min-w-[200px]">
      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
        Search
      </label>
      <Input 
        placeholder="Search..." 
        className="text-sm"
      />
    </div>
    
    {/* Filters - full width on mobile */}
    <div className="w-full sm:w-auto sm:min-w-[150px]">
      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
        Status
      </label>
      <Select>
        {/* options */}
      </Select>
    </div>
    
    {/* Action button */}
    <Button 
      variant="outline" 
      size="sm" 
      className="w-full sm:w-auto"
    >
      Clear Filters
    </Button>
  </div>
</div>
```

### 🎴 Card Patterns

#### Summary Cards Grid
```tsx
<div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
  <Card>
    <CardHeader className="pb-1 sm:pb-2">
      <CardTitle className="text-xs sm:text-sm font-medium text-gray-600">
        Total
      </CardTitle>
    </CardHeader>
    <CardContent className="pt-1 sm:pt-2">
      <div className="text-lg sm:text-2xl font-bold text-blue-600">
        {count}
      </div>
    </CardContent>
  </Card>
</div>
```

### 📑 Page Layout Pattern

```tsx
export default function AdminPage() {
  return (
    <div className="px-2 sm:px-0">
      {/* Page Header */}
      <div className="mb-4 sm:mb-6 lg:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1 sm:mb-2">
            Page Title
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Description
          </p>
        </div>
        <Button
          className="bg-gradient-to-r from-purple-600 to-blue-600 
                     hover:from-purple-700 hover:to-blue-700 
                     text-white flex items-center justify-center gap-2 
                     w-full sm:w-auto"
          size="sm"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">Add New</span>
        </Button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <ResponsiveTable>
          {/* table content */}
        </ResponsiveTable>
      </div>
    </div>
  );
}
```

## 🎨 Visual Hierarchy

### Mobile (< 640px)
- **Focus**: Essential information only
- **Layout**: Single column, stacked
- **Buttons**: Icon-only or full-width
- **Text**: Smaller sizes (xs, sm)
- **Spacing**: Tighter (2, 3, 4)

### Tablet (640px - 1024px)
- **Focus**: Balanced information
- **Layout**: 2-3 columns where appropriate
- **Buttons**: Icon + text
- **Text**: Medium sizes (sm, base)
- **Spacing**: Medium (3, 4, 6)

### Desktop (> 1024px)
- **Focus**: Full information display
- **Layout**: Multi-column grids
- **Buttons**: Full text with icons
- **Text**: Larger sizes (base, lg, xl)
- **Spacing**: Generous (4, 6, 8)

## 🎯 Touch Target Guidelines

### Minimum Sizes (Mobile)
- **Buttons**: 44px × 44px minimum
- **Links**: 44px × 44px minimum
- **Input fields**: 44px height minimum
- **Checkboxes/Radio**: 44px × 44px touch area

### Spacing
- **Between buttons**: 8px minimum (gap-2)
- **Between form fields**: 12px minimum (gap-3)
- **Between sections**: 16px minimum (gap-4)

## 📊 Breakpoint Strategy

```css
/* Tailwind breakpoints used */
sm: 640px   /* Tablet and up */
md: 768px   /* Medium tablet and up */
lg: 1024px  /* Desktop and up */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large desktop */
```

### Usage Pattern:
1. **Default (mobile-first)**: Base styles for mobile
2. **sm:**: Enhance for tablets
3. **lg:**: Optimize for desktop
4. **xl:**: Polish for large screens

## 🚀 Performance Tips

### Mobile Optimization
```tsx
// Reduce animations on mobile
@media (max-width: 640px) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Lazy Loading
```tsx
// Load heavy components only when needed
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Skeleton />,
  ssr: false
});
```

### Virtual Scrolling
```tsx
// For tables with 100+ rows
import { useVirtualizer } from '@tanstack/react-virtual';
```

## ✅ Checklist for New Pages

- [ ] Page container has `px-2 sm:px-0`
- [ ] Page header is responsive (flex-col sm:flex-row)
- [ ] Title uses responsive text sizes
- [ ] Primary button is full-width on mobile
- [ ] Tables wrapped in `<ResponsiveTable>`
- [ ] Table headers are sticky
- [ ] Table cells have responsive padding
- [ ] Long text has truncation with tooltips
- [ ] Action buttons are optimized for mobile
- [ ] Form inputs are full-width on mobile
- [ ] Cards use responsive grid
- [ ] Touch targets are 44px minimum
- [ ] Tested on mobile viewport (375px)
- [ ] Tested on tablet viewport (768px)
- [ ] Tested on desktop viewport (1440px)

## 🎨 Color & Contrast

### Ensure Readability
- **Text on white**: Use gray-800, gray-700, gray-600
- **Text on colored bg**: Ensure 4.5:1 contrast ratio
- **Links**: Use blue-600 with underline on hover
- **Disabled states**: Use gray-400 with 50% opacity

### Status Colors
```tsx
// Success
className="bg-green-100 text-green-800"

// Warning  
className="bg-yellow-100 text-yellow-800"

// Error
className="bg-red-100 text-red-800"

// Info
className="bg-blue-100 text-blue-800"

// Neutral
className="bg-gray-100 text-gray-800"
```

## 📱 Testing Checklist

### Devices to Test
- [ ] iPhone SE (375px)
- [ ] iPhone 12/13/14 (390px)
- [ ] iPhone 14 Pro Max (430px)
- [ ] iPad Mini (768px)
- [ ] iPad Pro (1024px)
- [ ] Desktop (1440px)

### Features to Test
- [ ] Horizontal scrolling works smoothly
- [ ] Scroll indicators appear/disappear correctly
- [ ] Sticky headers stay in place
- [ ] Buttons are easily tappable
- [ ] Text doesn't overflow
- [ ] Forms are usable
- [ ] Modals fit on screen
- [ ] Navigation is accessible
- [ ] Performance is acceptable

---

**Quick Start**: Copy any pattern above and adjust the content to match your needs!

