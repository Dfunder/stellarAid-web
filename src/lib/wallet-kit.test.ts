import { beforeEach, describe, expect, it, vi } from "vitest";

const LOAD_ERROR = "Could not load the wallet library. Check your connection and try again.";

describe("loadWalletKit", () => {
  let loadWalletKit: typeof import("./wallet-kit").loadWalletKit;

  // The cache lives in the module, so every test needs a fresh copy.
  beforeEach(async () => {
    vi.resetModules();
    ({ loadWalletKit } = await import("./wallet-kit"));
  });

  it("calls the loader once across repeated calls", async () => {
    const kit = { name: "kit" };
    const loader = vi.fn().mockResolvedValue(kit);

    expect(await loadWalletKit(loader)).toBe(kit);
    expect(await loadWalletKit(loader)).toBe(kit);
    expect(loader).toHaveBeenCalledTimes(1);
  });

  it("shares one promise between concurrent calls", async () => {
    const kit = { name: "kit" };
    let finish: (value: typeof kit) => void = () => {};
    const loader = vi.fn(() => new Promise<typeof kit>((resolve) => (finish = resolve)));

    const first = loadWalletKit(loader);
    const second = loadWalletKit(loader);
    expect(second).toBe(first);
    expect(loader).toHaveBeenCalledTimes(1);

    finish(kit);
    expect(await Promise.all([first, second])).toEqual([kit, kit]);
  });

  it("gives a readable error and loads again after a failure", async () => {
    const kit = { name: "kit" };
    const loader = vi
      .fn()
      .mockRejectedValueOnce(new Error("Failed to fetch dynamically imported module"))
      .mockResolvedValueOnce(kit);

    await expect(loadWalletKit(loader)).rejects.toThrow(LOAD_ERROR);
    expect(await loadWalletKit(loader)).toBe(kit);
    expect(await loadWalletKit(loader)).toBe(kit);
    expect(loader).toHaveBeenCalledTimes(2);
  });

  it("gives every waiting caller the readable error", async () => {
    const loader = vi.fn().mockRejectedValue(new Error("offline"));
    const results = await Promise.allSettled([loadWalletKit(loader), loadWalletKit(loader)]);

    expect(results.map((r) => r.status === "rejected" && r.reason.message)).toEqual([LOAD_ERROR, LOAD_ERROR]);
    expect(loader).toHaveBeenCalledTimes(1);
  });
});
