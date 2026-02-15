// This is a scalable test case generator for Candy Crush web using Playwright and POM.
// For demonstration, we generate a few sample cases. For 500+ cases, use a data-driven approach.

import { test, expect } from '@playwright/test';
import { CandyCrushHomePage } from '../pages/CandyCrushHomePage';

const testCases = [
  { name: 'Home page loads', check: async (page: any, home: CandyCrushHomePage) => expect(await home.isLoaded()).toBeTruthy() },
  // Add more test cases here, e.g., navigation, UI elements, etc.
];

test.describe('Candy Crush POM Scalable Suite', () => {
  for (const tc of testCases) {
    test(tc.name, async ({ page }) => {
      const home = new CandyCrushHomePage(page);
      await home.goto();
      await home.acceptCookiesIfVisible();
      await tc.check(page, home);
    });
  }
});
