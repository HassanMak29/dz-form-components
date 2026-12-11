import { describe, expect, it } from "vitest";
import pkg from "../package.json";

/**
 * Runtime dependencies must stay in `dependencies`: tsup only externalises what
 * it finds there, so a dependency moved to devDependencies gets bundled into
 * dist and silently bloats (and duplicates) the published output.
 */
describe("package manifest", () => {
  it("keeps runtime dependencies in `dependencies`", () => {
    for (const name of ["@radix-ui/react-select", "clsx", "tailwind-merge"]) {
      expect(
        pkg.dependencies,
        `${name} must be a runtime dependency`,
      ).toHaveProperty(name);
      expect(
        pkg.devDependencies,
        `${name} must not be a devDependency`,
      ).not.toHaveProperty(name);
    }
  });

  it("keeps react and react-dom as peer dependencies only", () => {
    expect(pkg.dependencies).not.toHaveProperty("react");
    expect(pkg.dependencies).not.toHaveProperty("react-dom");
  });
});
