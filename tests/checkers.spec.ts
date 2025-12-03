import { test, expect } from '@playwright/test';

test.describe('Checkers App', () => {
  test.beforeEach(async ({ page }) => {
    const title = page.getByRole('heading', { name: 'Checkers' });
    
    await page.goto('https://www.gamesforthebrain.com/game/checkers/');
    await title.isVisible();
  });

  test('should have the correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Checkers/);
  });
})