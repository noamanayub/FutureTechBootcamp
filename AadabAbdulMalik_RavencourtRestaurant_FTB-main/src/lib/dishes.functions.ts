import { createServerFn } from "@tanstack/react-start";
import { DISHES, type Dish } from "./dishes";

export const getDish = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) => {
    const d = data as { id?: string };
    if (!d?.id || typeof d.id !== "string") throw new Error("id required");
    return { id: d.id };
  })
  .handler(async ({ data }): Promise<Dish> => {
    // Simulate a tiny backend latency for the loading state.
    await new Promise((r) => setTimeout(r, 120));
    const dish = DISHES.find((x) => x.id === data.id);
    if (!dish) throw new Error("Dish not found");
    return dish;
  });
