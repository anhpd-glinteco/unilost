import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PostCard } from "@/components/post-card";

describe("PostCard date on the Worker", () => {
  it("renders the Vietnam calendar day for a timestamp before UTC midnight", () => {
    const html = renderToStaticMarkup(<PostCard post={{id:"demo",type:"found",title:"TC04",location:"Test",color:"blue",category:"other",createdAt:"2026-10-18T17:30:00Z",emoji:"📦"}}/>);
    expect(html).toContain("19/10/2026");
  });
});