import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";

import { navItems, workExperience } from "../data/index.ts";
import { roverKeyframes, roverOffset, roverPath } from "../utils/rover.ts";

test("the menu and page ruler place Experience immediately before Projects", () => {
  const links = navItems.map((item) => item.link);
  const experience = links.indexOf("#workExperience");
  assert.ok(experience >= 0);
  assert.equal(links[experience + 1], "#projects");
});

test("both fields have distinct search targets and working local photos", () => {
  const ids = new Set(workExperience.map((job) => job.id));
  assert.equal(ids.size, workExperience.length);
  for (const track of ["Robotics", "iOS"]) {
    const jobs = workExperience.filter((job) => job.track === track);
    assert.ok(jobs.some((job) => job.org === "Hidonix"));
    const photos = jobs.flatMap((job) => job.photos);
    assert.ok(photos.length > 0);
    for (const photo of photos) {
      assert.match(photo.src, /^\.\/experience\//);
      assert.ok(photo.alt.trim() && photo.caption.trim());
      assert.ok(statSync(new URL(`../public/${photo.src}`, import.meta.url)).size > 0);
    }
  }
});

test("each role has distinct technical points with supporting details", () => {
  for (const { id, highlights } of workExperience) {
    assert.ok(highlights.length > 1, id);
    const leads = highlights.map(({ lead }) => lead.trim());
    assert.equal(new Set(leads).size, leads.length, id);
    assert.ok(highlights.every(({ lead, detail }) => lead.trim() && detail.trim()), id);
  }
});

test("the CSU Northridge iOS role is listed as part-time", () => {
  const job = workExperience.find((item) => item.id === "csun-ios");
  assert.ok(job);
  assert.match(job.role, /\bpart-time\b/i);
});

test("the office photo identifies Hido I in its caption and alternative text", () => {
  const office = workExperience.flatMap((job) => job.photos)
    .find((photo) => photo.src.endsWith("/hidonix-rover.webp"));
  assert.ok(office);
  assert.match(office.caption, /\bHido I\b/);
  assert.match(office.alt, /\bHido I\b/);
});

test("the Hidonix expo photo shows Hido I", () => {
  const expo = workExperience.flatMap((job) => job.photos)
    .find((photo) => photo.src.endsWith("/hidonix-booth.webp"));
  assert.ok(expo);
  assert.equal(expo.caption, "Hido I · Expo");
  assert.match(expo.alt, /\bHido I\b/);
});

test("the rover reverses with scroll and stays on the trail at either end", () => {
  const position = (top) => roverOffset(top, 1500, 1000);
  assert.equal(position(1200), 0);
  assert.equal(position(-1800), 1500);
  const middle = position(-250);
  assert.equal(middle, 750);
  assert.ok(position(-500) > middle);
  assert.ok(position(0) < middle);
});

test("short and collapsed timelines still yield finite, bounded positions", () => {
  assert.equal(roverOffset(400, 0, 800), 0);
  assert.equal(roverOffset(350, 100, 800), 50);
  assert.equal(roverOffset(0, 100, 800), 100);
});

test("the fallback tracks the sticky midpoint without backing up on small scrolls", () => {
  for (const [height, viewport] of [[1900, 940], [880, 940], [3200, 850]]) {
    for (const distance of [0, 0.5, 2, 3, 2, 0.5, height / 2, height - 1, height]) {
      const top = viewport / 2 - distance;
      assert.equal(top + roverOffset(top, height, viewport), viewport / 2);
    }
  }
});

test("the winding route meets each date, loops between sections and reaches the end of Projects", () => {
  for (const [width, height, dates, projectsTop, viewport] of [
    [48, 6150, [0, 860, 1750, 2650], 3520, 850],
    [112, 2700, [0, 490], 1040, 900],
    [80, 4200, [20, 720, 1380, 1880], 2510, 375],
  ]) {
    const center = width / 2;
    const path = roverPath(width, height, dates, projectsTop, viewport);
    const points = path.split(/[MC]/).slice(1).map((segment) => segment.trim().split(/\s+/).map(Number));
    assert.ok(points.flat().every(Number.isFinite));
    const ends = points.map((point) => point.slice(-2));
    assert.deepEqual(ends[0], [center, 0]);
    for (const y of dates) {
      assert.ok(ends.some(([x, end]) => x === center && Math.abs(end - y) < 0.01));
    }
    const curl = ends.filter(([x]) => x > width);
    assert.ok(curl.some(([, y], i) => i > 0 && y < curl[i - 1][1]));
    assert.ok(curl.every(([, y]) => Math.abs(y - projectsTop) < Math.min(80, viewport / 10)));
    assert.equal(ends.at(-1)[0], center);
    assert.ok(Math.abs(ends.at(-1)[1] - height) < 0.01);
  }
});

test("a bend moves the rover sideways without shifting its vertical anchor", () => {
  const frames = roverKeyframes({
    getTotalLength: () => 1000,
    getPointAtLength: (distance) => ({
      x: 50 + 20 * Math.sin(distance / 50),
      y: distance + 5 * Math.sin(distance / 100),
    }),
  }, 550, 400);
  assert.equal(frames[0].offset, 0);
  assert.equal(frames.at(-1).offset, 1);
  for (const { offset, transform } of frames) {
    if (offset < 0.45 || offset > 0.65) assert.match(transform, /, 0px, 0\)/);
  }
});

test("scroll progress and steering stay continuous through the full turn into Projects", () => {
  const radius = 60;
  const loop = 2 * Math.PI * radius;
  const frames = roverKeyframes({
    getTotalLength: () => loop + 600,
    getPointAtLength: (distance) => {
      if (distance < 300) return { x: 80, y: distance };
      if (distance > 300 + loop) return { x: 80, y: distance - loop };
      const angle = (distance - 300) / radius;
      return { x: 80 + radius * (Math.cos(angle) - 1), y: 300 + radius * Math.sin(angle) };
    },
  }, 300, 800);
  const headings = frames.map((frame) => {
    assert.deepEqual(Object.keys(frame), ["offset", "transform"]);
    assert.match(frame.transform, /^translate3d\(/);
    return Number(frame.transform.match(/rotate\((.+)deg\)/)[1]);
  });
  assert.ok(headings.at(-1) - headings[0] > 340);
  for (let i = 1; i < headings.length; i++) {
    assert.ok(frames[i].offset > frames[i - 1].offset);
    const turn = headings[i] - headings[i - 1];
    assert.ok(turn >= 0 && turn < 15);
  }
});
