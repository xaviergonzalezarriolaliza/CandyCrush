import { Page } from '@playwright/test';

export class CandyCrushHomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://www.king.com/game/candycrush/');
  }

  async acceptCookiesIfVisible() {
    const acceptButton = this.page.locator('button:has-text("Accept Cookies")');
    if (await acceptButton.isVisible()) {
      await acceptButton.click();
    }
  }

  async isLoaded() {
    // Check for a unique banner element on the Candy Crush page
    return this.page.locator('img[alt="Candy Crush Saga"]').first().isVisible();
  }

  // Add more methods for navigation, login, etc. as needed
}
