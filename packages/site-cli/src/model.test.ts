import assert from "node:assert/strict";
import { describe, it } from "node:test";

import portfolio from "../../../portfolio/src/data/portfolio.json" with { type: "json" };
import records from "../../../records/src/data/records.json" with { type: "json" };
import siteContent from "../../../src/data/site-content.json" with { type: "json" };
import writings from "../../../src/data/writings.json" with { type: "json" };
import {
  DataValidationError,
  validateRecords,
  validateSiteContent,
  validatePortfolio,
  validateWritings
} from "./model.js";

describe("repository data validation", () => {
  it("accepts the checked-in canonical data", () => {
    assert.doesNotThrow(() => validateSiteContent(siteContent));
    assert.doesNotThrow(() => validateWritings(writings));
    assert.doesNotThrow(() => validateRecords(records));
    assert.doesNotThrow(() => validatePortfolio(portfolio));
  });

  it("requires exactly five writings", () => {
    assert.throws(
      () => validateWritings(writings.slice(0, 4)),
      (error: unknown) =>
        error instanceof DataValidationError &&
        error.issues.some((issue) => issue.includes("必ず5件"))
    );
  });

  it("detects translation key drift", () => {
    const invalid = structuredClone(siteContent);
    delete (invalid.translations.en as Record<string, string>)["heading.basic"];
    assert.throws(
      () => validateSiteContent(invalid),
      (error: unknown) =>
        error instanceof DataValidationError &&
        error.issues.includes(
          "translations.ja/en のキーを完全一致させてください"
        )
    );
  });

  it("rejects records that are not newest-first", () => {
    const invalid = [records[1], records[0], ...records.slice(2)];
    assert.throws(() => validateRecords(invalid), /新しい順/);
  });

  it("rejects a work github URL outside github.com", () => {
    const invalid = structuredClone(portfolio);
    invalid[0].github = "https://example.com/repo";
    assert.throws(
      () => validatePortfolio(invalid),
      /github はgithub.comのHTTP\(S\) URLにしてください/
    );
  });

  it("rejects an unknown work category", () => {
    const invalid = structuredClone(portfolio);
    invalid[0].categories = ["website", "demo"];
    assert.throws(
      () => validatePortfolio(invalid),
      /categories\[1\] は website, app, event, source-code, advent-calendar, book, curation のいずれかにしてください/
    );
  });

  it("rejects technologies on a work", () => {
    const invalid = structuredClone(portfolio) as Array<
      (typeof portfolio)[number] & { technologies?: string[] }
    >;
    invalid[0].technologies = ["Vue.js"];
    assert.throws(
      () => validatePortfolio(invalid),
      /technologies は使えません/
    );
  });

  it("rejects a portfolio that is not in creation order", () => {
    const invalid = structuredClone(portfolio);
    const first = invalid[0];
    invalid[0] = invalid[1];
    invalid[1] = first;
    assert.throws(
      () => validatePortfolio(invalid),
      /portfolio は作った順にしてください/
    );
  });

  it("rejects portfolio left inside site content", () => {
    const invalid = structuredClone(siteContent) as Record<string, unknown>;
    invalid.portfolio = portfolio;
    assert.throws(
      () => validateSiteContent(invalid),
      /portfolio は portfolio\/src\/data\/portfolio.json に置いてください/
    );
  });

  it("rejects an invalid eventUrl", () => {
    const invalid = structuredClone(records);
    invalid[0] = { ...invalid[0], eventUrl: "not-a-url" };
    assert.throws(
      () => validateRecords(invalid),
      /records\[0\]\.eventUrl はHTTP\(S\) URLにしてください/
    );
  });
});
