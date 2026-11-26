# Portfolio Performance Report

## Overview

This report documents the Lighthouse performance audits conducted on all five portfolio pages before and after completing the performance optimization tasks.

The optimizations focused on:
- Lazy loading images that appear below the fold.
- Deferring non-critical JavaScript.
- Preloading the primary font.
- Adding display=swap to Google Fonts imports.

## Lighthouse Audit Results

The following table compares the Lighthouse Performance scores recorded before and after the optimizations.

| Page | Before | After |
|---|---:|---:|
| Home (`index.html`) | 99 | 88 |
| About (`about.html`) | 99 | 86 |
| Services (`services.html`) | 93 | 87 |
| Team (`team.html`) | 92 | 86 |
| Contact (`contact.html`) | 99 | 76 |

## Performance Metrics Comparison

### 1. Home Page (`index.html`)

| Metric | Before | After |
|---|---:|---:|
| First Contentful Paint (FCP) | 1.6 s | 3.1 s |
| Largest Contentful Paint (LCP) | 2.0 s | 3.1 s |
| Speed Index | 1.6 s | 3.4 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 |

### 2. About Page (`about.html`)

| Metric | Before | After |
|---|---:|---:|
| First Contentful Paint (FCP) | 1.6 s | 3.2 s |
| Largest Contentful Paint (LCP) | 2.0 s | 3.2 s |
| Speed Index | 1.6 s | 3.2 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 |

### 3. Services Page (`services.html`)

| Metric | Before | After |
|---|---:|---:|
| First Contentful Paint (FCP) | 1.6 s | 3.1 s |
| Largest Contentful Paint (LCP) | 3.1 s | 3.1 s |
| Speed Index | 1.6 s | 3.3 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 |

### 4. Team Page (`team.html`)

| Metric | Before | After |
|---|---:|---:|
| First Contentful Paint (FCP) | 1.6 s | 3.2 s |
| Largest Contentful Paint (LCP) | 2.9 s | 3.2 s |
| Speed Index | 1.6 s | 3.4 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0.107 | 0 |

### 5. Contact Page (`contact.html`)

| Metric | Before | After |
|---|---:|---:|
| First Contentful Paint (FCP) | 1.6 s | 3.4 s |
| Largest Contentful Paint (LCP) | 1.9 s | 4.6 s |
| Speed Index | 1.6 s | 3.4 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 |

## Optimizations Implemented

### 1. Lazy Loading Images
Added lazy loading to images that appear below the fold to avoid loading them before they are needed.

### 2. Deferring Non-Critical JavaScript
Deferred the loading of page-specific JavaScript modules so that scripts not required immediately do not need to load on every page.

### 3. Preloading the Primary Font
Added font preloading to make the primary font available earlier during page loading.

### 4. Font Display Optimization
Updated Google Fonts imports to use display=swap so that fallback fonts can be displayed while web fonts are loading.

## Observations

- Total Blocking Time remained at 0 ms across all five pages in both audit runs.
- Cumulative Layout Shift improved on the Team page from 0.107 to 0.
- Cumulative Layout Shift remained at 0 on the other four pages.
- The post-optimization Lighthouse Performance scores were lower than the baseline scores on all five pages.
- The Contact page recorded the lowest post-optimization Performance score of 76, with an LCP of 4.6 seconds.

## Conclusion

The performance optimization tasks were implemented across the portfolio pages. The Lighthouse reports show that Total Blocking Time remained at 0 ms and layout stability was maintained or improved. However, the post-optimization audit recorded lower Performance scores and slower paint metrics compared with the baseline. Further investigation would be required to identify the reasons for these differences and improve the measured performance.