# Summary views

Pick the smallest view that makes the key point. Keep only the calls, files, and states the reader needs. Show the full block only when most of it is new, or when omitting context would hide ownership or order.

| The point is about | View |
|---|---|
| Logic or an algorithm | Pseudocode |
| Runtime control flow | Call tree |
| UI structure | Component tree, with state and module boundaries |
| File responsibility, broad refactors | Shallow file tree |
| Interaction between parts | Mermaid sequence diagram |
| What changed in an existing shape | `diff` block, matched to the shape |

A `diff` of a call tree:

```diff
 submitForm
   createSession
     persistPrompt
+    expandSkillMention
     launchAgent
```

A `diff` of control flow:

```diff
 on(save)
-  write content
+  if content is unchanged
+    return cached result
+  write new content
```
