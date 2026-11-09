# Good and bad tests

A test is a claim about what the code does for its users: a caller, an end user, or another service. Behavior is what they can observe through the interface they use: return values, errors, state they can read back, and effects outside the code, such as a request sent or a row written. Implementation is what they cannot observe: private helpers, internal call order, and which collaborator did the work.

## Two imagined edits

Judge each test against both.

- **Break the behavior.** Make the code return a wrong value, skip an effect, or do it twice. If the test still passes, it proves nothing. The usual causes are an assertion looser than the contract, an expected value computed by the code under test, a restated constant that never runs the code reading it, and an assertion on data the test built itself.
- **Change the internals.** Keep every observable result and restructure underneath. If the test fails, it is pinned to the implementation.

Keep a test that catches the first and survives the second. Rewrite or delete the rest, and delete only as `../../../references/testing.md` defines a deletion.

The contract decides, not the shape of the assertion. When "an empty cart never charges" is the promise, asserting that the payment client got no call is behavior, and it needs a paired case where the charge happens, to show the test can see a call. The payload a mocked external service receives is behavior, because that service observes it. A call to an internal helper is not. An exact error message pins wording nobody reads. The error type callers branch on is the contract.

A test can pin an invariant instead of a call, such as a key that must exist in two tables, or a compile-time type check.

## Examples

```typescript
// Good: observable behavior through the public interface
test("user can checkout with a valid cart", async () => {
  const cart = createCart();
  cart.add(product);
  const result = await checkout(cart, paymentMethod);
  expect(result.status).toBe("confirmed");
});

// Bad: pinned to an internal collaborator
test("checkout calls paymentService.process", async () => {
  await checkout(cart, payment);
  expect(mockPayment.process).toHaveBeenCalledWith(cart.total);
});
```

```typescript
// Bad: bypasses the interface to verify
test("createUser saves to the database", async () => {
  await createUser({ name: "Alice" });
  const row = await db.query("SELECT * FROM users WHERE name = ?", ["Alice"]);
  expect(row).toBeDefined();
});

// Good: verifies through the interface
test("a created user can be retrieved", async () => {
  const user = await createUser({ name: "Alice" });
  expect((await getUser(user.id)).name).toBe("Alice");
});
```

```typescript
// Bad: recomputes the expected value the way the code does
test("calculateTotal sums line items", () => {
  const items = [{ price: 10 }, { price: 5 }];
  expect(calculateTotal(items)).toBe(items.reduce((sum, i) => sum + i.price, 0));
});

// Good: an independent literal
test("calculateTotal sums line items", () => {
  expect(calculateTotal([{ price: 10 }, { price: 5 }])).toBe(15);
});
```
