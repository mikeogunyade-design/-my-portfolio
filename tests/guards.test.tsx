import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, cleanup, fireEvent } from "@testing-library/react";
import { personal, validLinkedin, localAsset } from "../src/data/personal";
import { contactSchema } from "../src/lib/validation";
import { Portrait, Socials } from "../src/components/ui";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
describe("public profile guards", () => {
  it("rejects placeholders and unsafe asset paths", () => {
    for (const x of [
      "",
      "[PHOTOGRAPH_PATH]",
      "https://example.com/a.jpg",
      "//evil.test/a",
      "/../a",
    ])
      expect(localAsset(x)).toBe(false);
    expect(localAsset("/portrait.jpg")).toBe(true);
  });
  it("only enables HTTPS LinkedIn profiles", () => {
    for (const x of [
      "[LINKEDIN_URL]",
      "http://linkedin.com/in/a",
      "https://evil.test/in/a",
      "https://linkedin.com.evil.test/in/a",
    ])
      expect(validLinkedin(x)).toBe(false);
    expect(validLinkedin("https://www.linkedin.com/in/mto")).toBe(true);
  });
  it("renders monogram and no unset profile link", () => {
    const { container } = render(
      <>
        <Portrait />
        <Socials />
      </>,
    );
    expect(container.innerHTML).not.toContain("[PHOTOGRAPH_PATH]");
    expect(container.querySelector("a[href*=linkedin]")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(
      "/mto-dark.svg",
    );
  });
  it("supports configured portrait and loading failure", () => {
    const prior = personal.photoSrc;
    personal.photoSrc = "/missing.jpg";
    try {
      const { getByAltText } = render(<Portrait />);
      fireEvent.error(getByAltText(personal.name));
      expect(getByAltText("Original MTO monogram")).toBeTruthy();
    } finally {
      personal.photoSrc = prior;
    }
  });
  it("shows configured LinkedIn", () => {
    const prior = personal.linkedinUrl;
    personal.linkedinUrl = "https://www.linkedin.com/in/mto";
    try {
      const { getByText } = render(<Socials />);
      expect(getByText(/LinkedIn/)).toBeTruthy();
    } finally {
      personal.linkedinUrl = prior;
    }
  });
});
describe("contact validation", () => {
  const valid = {
    name: "Sample User",
    email: "sample@example.com",
    subject: "Internship",
    message: "A fictional enquiry for a test.",
  };
  it("accepts a valid enquiry", () =>
    expect(contactSchema.safeParse(valid).success).toBe(true));
  it("rejects invalid email and excessive fields", () => {
    expect(
      contactSchema.safeParse({ ...valid, email: "invalid" }).success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ ...valid, message: "x".repeat(5001) }).success,
    ).toBe(false);
    expect(contactSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
  });
});
