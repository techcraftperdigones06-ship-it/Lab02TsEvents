# RUN.md — Lab 02 TypeScript Event Payloads

## Commands Used

npm init -y
npm install -D typescript
npx tsc --init --strict --rootDir src --outDir dist
npx tsc
node dist/main.js

## Sample Console Output

click @ 120,45
submitted loginForm
Handler failed: Validation failed
Something went wrong

## Notes

- "click" and "error" events are handled synchronously.
- "submit" events are validated asynchronously with a simulated
  200ms delay using a Promise-wrapped setTimeout.
- Empty form values cause handleUiEvent to throw, which is caught
  in main.ts using try/catch.