import { describe, expect, it, vi } from "vitest";
import { siteConfig } from "@/config/site";
import { THEME_COLORS } from "@/config/theme";

const imageResponse = vi.hoisted(() => vi.fn());

vi.mock("next/og", () => ({ ImageResponse: imageResponse }));

import OpengraphImage, { contentType, size } from "./opengraph-image";

describe("opengraph-image", () => {
  it("uses the shared theme colors", () => {
    OpengraphImage();

    expect(imageResponse).toHaveBeenCalledTimes(1);
    const element = imageResponse.mock.calls[0][0] as {
      props: { style: Record<string, unknown>; children: unknown[] };
    };
    expect(element.props.style).toMatchObject({
      backgroundColor: THEME_COLORS.surfaceDark,
      color: THEME_COLORS.textDark,
    });
    expect(element.props.children[0]).toEqual(siteConfig.name);
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe("image/png");
  });
});
