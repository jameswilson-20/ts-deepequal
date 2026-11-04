# Deep structural equality

Checking nested objects and arrays for exact structural matches usually pulls in heavy dependencies. We need a way to verify payload shapes without bloating the runtime.

This TypeScript implementation relies strictly on the standard library. You do not need to install external packages or connect to a third-party service to validate your data structures.

```
deepequal.ts
```
Execute the test suite alongside the core implementation to see how it handles edge cases like undefined values and mismatched array lengths.

## Common questions

**Do I need to install an SDK first?**  
No. `deepequal.test.ts` handles the request over standard HTTP. This keeps the setup down to just `npx tsx` and a single environment variable. When you are just comparing object structures, you really do not need any other dependencies.