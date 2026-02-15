import { test, expect } from '@playwright/test';
import { CandyCrushHomePage } from '../pages/CandyCrushHomePage';

test.describe('Candy Crush Home Page', () => {
  test.beforeEach(async ({ page }) => {
    const home = new CandyCrushHomePage(page);
    await home.goto();
    await home.acceptCookiesIfVisible();
  });

  test('should load the home page', async ({ page }) => {
    const home = new CandyCrushHomePage(page);
    expect(await home.isLoaded()).toBeTruthy();
  });

  // Add more tests here following the POM pattern
});
