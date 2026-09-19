# Deep structural equality

Checking nested objects and arrays for exact structural matches usually pulls in heavy assertion libraries. Skip the extra bloat.

This TypeScript implementation relies strictly on the standard library. You do not need to install external packages or connect to remote services just to verify your data payloads.

```
deepequal.ts
```
Execute the test suite located right next to the core logic. It walks through the edge cases and shows exactly how the comparisons handle tricky nested structures.