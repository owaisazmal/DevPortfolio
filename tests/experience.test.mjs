import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";

import { navItems, workExperience } from "../data/index.ts";
import { roverOffset } from "../utils/rover.ts";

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
