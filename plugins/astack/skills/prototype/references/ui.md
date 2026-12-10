# UI prototype

Several radically different variants on one route, switched from a floating bar. The user flips between them, picks one, or takes pieces from each.

## Where it lives

Prefer an existing page. A prototype is easier to judge against the real header, data, and density, and every variant looks fine in a vacuum. Render the variants on the same route behind a `?variant=` search param, and keep the data fetching above the switch. Something that would naturally sit inside a page still goes there.

Use a new throwaway route only when no host page exists. Follow the project's routing convention, put `prototype` in the path, and use the same param.

## Steps

1. **State the question and the count** in one line at the top of the file, or as a short visible intro on the page or switcher bar so reviewers see what they are comparing. Default to 3 variants, and use at most 5. More than that stops being radically different.
2. **Draft each variant** against the page's purpose, its real data, and the project's component library, as `VariantA`, `VariantB`, `VariantC`. Variants disagree on structure: layout, information hierarchy, and primary affordance. If two come out alike, redo one and rule out the shape they share. Share small parts, never the layout.
3. **Switch on the param.**

   ```tsx
   const variant = searchParams.get("variant") ?? "A";
   return (
     <>
       {variant === "A" && <VariantA {...data} />}
       {variant === "B" && <VariantB {...data} />}
       {variant === "C" && <VariantC {...data} />}
       <PrototypeSwitcher variants={["A", "B", "C"]} current={variant} />
     </>
   );
   ```

4. **Build the switcher.** A fixed bar at the bottom center: previous arrow, current key and name, next arrow, wrapping around. Arrows update the URL through the router, so a variant is shareable. The `←` and `→` keys also cycle, except when an input, textarea, or contenteditable has focus. Make it look unlike the page. Hide it in production builds.
5. **Hand it over.** Give the URL and the variant keys. The usual feedback is "the header from B with the sidebar from C", which is the real design.

## Rounds

For visual taste, ask each question with prototypes instead of words. Build new variants of the current question, take a verdict, and zoom in one level: overall design, then component groups, then single components. Add switcher buttons for meaningful states such as full and empty.

## Finish

Rewrite the winner properly when you fold it in, because it was written under prototype rules. Drop the losers and the switcher from the working branch. The full set goes to the throwaway branch.

Point variants that mutate at a stub. The question is how it looks, not whether the backend works.
