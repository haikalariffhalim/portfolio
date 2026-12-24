import { describe, expect, it } from "vitest";
import { projectThumbnails, youtubeThumbnail, youtubeVideoId } from "./media";

describe("youtubeVideoId", () => {
  it("reads the ID from watch, Shorts, embed, and youtu.be links", () => {
    expect(youtubeVideoId("https://www.youtube.com/watch?v=ybsJ6IJbIiA")).toBe(
      "ybsJ6IJbIiA",
    );
    expect(
      youtubeVideoId("https://www.youtube.com/watch?v=2-2A6h3l2Jk&t=10s"),
    ).toBe("2-2A6h3l2Jk");
    expect(youtubeVideoId("https://youtu.be/ybsJ6IJbIiA?si=abc")).toBe(
      "ybsJ6IJbIiA",
    );
    expect(youtubeVideoId("https://www.youtube.com/shorts/ybsJ6IJbIiA")).toBe(
      "ybsJ6IJbIiA",
    );
    expect(youtubeVideoId("https://www.youtube.com/embed/ybsJ6IJbIiA")).toBe(
      "ybsJ6IJbIiA",
    );
  });

  it("ignores links that are not YouTube videos", () => {
    expect(youtubeVideoId("https://www.tiktok.com/@kimalogy")).toBeUndefined();
    expect(
      youtubeVideoId("https://www.youtube.com/watch?v=short"),
    ).toBeUndefined();
    expect(
      youtubeVideoId("https://www.youtube.com/channel/UC12345678901"),
    ).toBeUndefined();
    expect(youtubeVideoId("not a url")).toBeUndefined();
    expect(youtubeVideoId(undefined)).toBeUndefined();
  });
});

describe("youtubeThumbnail", () => {
  it("builds the large thumbnail URL", () => {
    expect(
      youtubeThumbnail("https://www.youtube.com/watch?v=ybsJ6IJbIiA"),
    ).toBe("https://i.ytimg.com/vi/ybsJ6IJbIiA/maxresdefault.jpg");
    expect(
      youtubeThumbnail("https://www.tiktok.com/@kimalogy"),
    ).toBeUndefined();
  });
});

describe("projectThumbnails", () => {
  it("prefers the project's own image", () => {
    expect(
      projectThumbnails({
        thumbnail: "/thumbnails/review.jpg",
        links: { live: "https://www.youtube.com/watch?v=ybsJ6IJbIiA" },
      }),
    ).toEqual(["/thumbnails/review.jpg"]);
  });

  it("derives a YouTube thumbnail and a smaller fallback", () => {
    expect(
      projectThumbnails({
        links: { live: "https://www.youtube.com/watch?v=ybsJ6IJbIiA" },
      }),
    ).toEqual([
      "https://i.ytimg.com/vi/ybsJ6IJbIiA/maxresdefault.jpg",
      "https://i.ytimg.com/vi/ybsJ6IJbIiA/hqdefault.jpg",
    ]);
  });

  it("returns nothing for a link without a thumbnail", () => {
    expect(
      projectThumbnails({
        links: { live: "https://www.tiktok.com/@kimalogy" },
      }),
    ).toEqual([]);
    expect(projectThumbnails({ links: {} })).toEqual([]);
  });
});
