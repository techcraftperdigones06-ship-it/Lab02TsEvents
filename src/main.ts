import { handleUiEvent } from "./events";
import type {UiEvent} from "./events";

async function run() {
  const events: UiEvent[] = [
    { type: "click", x: 120, y: 45 },
    { type: "submit", formId: "loginForm", values: { username: "jay", password: "1234" } },
    { type: "submit", formId: "emptyForm", values: { username: "", password: "" } },
    { type: "error", message: "Something went wrong" },
  ];

  for (const event of events) {
    try {
      await handleUiEvent(event);
    } catch (err) {
      if (err instanceof Error) {
        console.error("Handler failed:", err.message);
      }
    }
  }
}

run();