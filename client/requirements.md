## Packages
framer-motion | Smooth animations and page transitions for a premium feel
uuid | Generating unique IDs for history items
clsx | Utility for constructing className strings conditionally
tailwind-merge | Utility to merge tailwind classes without style conflicts

## Notes
- All generator logic is handled client-side using utility functions in `src/lib/generators.ts`.
- Mock algorithms generate realistic-looking SEO metadata based on the input keyword.
- History is persisted entirely via browser `localStorage`.
- No backend endpoints are called.
