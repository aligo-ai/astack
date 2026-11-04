# Mocking

Mock at system boundaries only: external APIs, time, randomness, and sometimes the database or file system. Prefer a real test database when the repo has one.

Do not mock your own modules, internal collaborators, or anything else you control.

## Design for it at the boundary

Pass external dependencies in, rather than creating them inside:

```typescript
function processPayment(order, paymentClient) {
  return paymentClient.charge(order.total);
}
```

Prefer one function per external operation over a generic fetcher, so each mock returns one shape and needs no conditional logic:

```typescript
const api = {
  getUser: (id) => fetch(`/users/${id}`),
  createOrder: (data) => fetch("/orders", { method: "POST", body: data }),
};
```
