# Redesign from first principles

When integrating a change, do not bolt it onto the existing design. Redesign as if the requirement had been a founding assumption.

1. Read every affected file and understand the current design.
2. Ask what you would build if you wrote this from scratch with the new requirement.
3. Propagate the change through every reference: types, docs, examples, and rationale.
4. Think through the whole redesign, then deliver it in increments.

This differs from questioning a premise, which tests a fact the current design assumes. Here the fact is known, and the design has to absorb it.
