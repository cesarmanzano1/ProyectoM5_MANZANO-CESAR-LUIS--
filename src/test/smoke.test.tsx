//src/test/smoke.test.tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

function SmokeComponent() {
  return <h1>React funciona</h1>;
}

describe("Smoke test", () => {
  test("React puede renderizar un componente", () => {
    render(<SmokeComponent />);

    expect(
      screen.getByRole("heading", {
        name: "React funciona",
      }),
    ).toBeInTheDocument();
  });
});