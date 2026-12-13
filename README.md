# Deep structural equality

Compare nested objects/arrays for structural equality — dependency-free.

TypeScript Deepequal uses only the typescript standard library; there is no service or dependency to install.

```
deepequal.ts
```
Run the TypeScript Deepequal test next to the implementation for concrete examples.

## Questions people ask

**Is there an SDK I should install first?**  
No. `deepequal.test.ts` reaches the call over plain HTTP, which is why the whole setup is `npx tsx` plus one environment variable. For a deepequal example that is the entire dependency story.

**How much of this is reusable?**  
`deepequal.test.ts` is the only part worth copying; everything else exists to make the example runnable on its own.
