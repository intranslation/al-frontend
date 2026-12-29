import { setupServer } from "msw/node";
import { handlers } from "#/core/api/custom/handlers";

export const server = setupServer(...handlers);
