---
globs: "**/*.{tsx,jsx}"
description: Apply this rule when working with Next.js components that include
  client-side only functionality like hover effects, animations, or
  browser-specific features.
---

When implementing client-side only features in Next.js, always use the useEffect + useState pattern to handle hydration mismatches. Ensure the server and client render exactly the same initial HTML structure, and only enable client-specific features (like hover effects) after the component has mounted.