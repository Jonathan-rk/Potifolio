import { FEATURED_PROJECTS, filterStudyProjects, findFeaturedProject, STUDY_PROJECTS } from "./projects";

describe("filterStudyProjects", () => {
  test("returns every project for the 'all' filter", () => {
    expect(filterStudyProjects(STUDY_PROJECTS, "all")).toHaveLength(STUDY_PROJECTS.length);
  });

  test("returns only projects of the selected category", () => {
    const result = filterStudyProjects(STUDY_PROJECTS, "react");
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === "react")).toBe(true);
  });

  test("does not mutate the source list", () => {
    const copy = [...STUDY_PROJECTS];
    filterStudyProjects(STUDY_PROJECTS, "sites");
    expect(STUDY_PROJECTS).toEqual(copy);
  });
});

describe("findFeaturedProject", () => {
  test("finds a project by slug", () => {
    expect(findFeaturedProject("ordemo")?.name).toBe("Ordemo");
  });

  test("returns undefined for unknown or missing slugs", () => {
    expect(findFeaturedProject("nope")).toBeUndefined();
    expect(findFeaturedProject(undefined)).toBeUndefined();
  });
});

describe("project data integrity", () => {
  test("every featured project has content in both languages", () => {
    for (const p of FEATURED_PROJECTS) {
      expect(p.summary.pt && p.summary.en).toBeTruthy();
      expect(p.caseStudy.built.pt.length).toBe(p.caseStudy.built.en.length);
      expect(p.caseStudy.principles.pt.length).toBe(p.caseStudy.principles.en.length);
    }
  });

  test("ids and slugs are unique", () => {
    const ids = STUDY_PROJECTS.map((p) => p.id);
    const slugs = FEATURED_PROJECTS.map((p) => p.slug);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
