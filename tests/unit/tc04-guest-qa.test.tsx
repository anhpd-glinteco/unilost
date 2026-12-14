import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { PostCard } from "@/components/post-card";
import { SearchShell } from "@/components/search-shell";

const post = { id: "demo", type: "found" as const, title: "Demo", location: "Thư viện", color: "xanh", category: "other", createdAt: "2026-12-14T00:00:00Z", emoji: "📦" };
const filters = { q: "", type: "all" as const, category: "", sort: "newest" as const, page: 1 };

it("shows a Vietnamese label instead of the stored legacy category", () => {
  const html = renderToStaticMarkup(<PostCard post={post} />);
  expect(html).toContain(">Khác</span>");
  expect(html).not.toContain(">other</span>");
});

it("provides an actual clean URL when the active search has no matches", () => {
  const html = renderToStaticMarkup(<SearchShell filters={{ ...filters, q: "khong co" }} result={{ kind:"ok", count:0, posts:[] }} />);
  expect(html).toMatch(/href="\/posts"[^>]*>Xóa bộ lọc<\/a>/);
  const unfiltered = renderToStaticMarkup(<SearchShell filters={filters} result={{ kind:"ok", count:0, posts:[] }} />);
  expect(unfiltered).not.toContain("Xóa bộ lọc");
});
