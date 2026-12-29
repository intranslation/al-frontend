import { setupWorker } from "msw/browser";
import { handlers } from "#/core/api/custom/handlers";

export const worker = setupWorker(...handlers);
