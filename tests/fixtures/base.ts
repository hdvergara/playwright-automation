import { test as base, expect } from '@playwright/test';
import { attachment } from 'allure-js-commons';
import fs from 'fs';
import path from 'path';

export { expect };

export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    await use(page);

    try {
      const passed = testInfo.status === testInfo.expectedStatus;
      const screenshot = await page.screenshot({ fullPage: false });

      if (passed) {
        await attachment('Screenshot Final', screenshot, { contentType: 'image/png' });
      } else {
        await attachment('Screenshot - Fallo', screenshot, { contentType: 'image/png' });

        const video = page.video();
        if (video) {
          const videoPath = path.join(testInfo.outputDir, 'recording.webm');
          await video.saveAs(videoPath);
          const videoBuffer = fs.readFileSync(videoPath);
          await attachment('Video - Fallo', videoBuffer, { contentType: 'video/webm' });
        }
      }
    } catch {
      // No tapar el error original del test si falla la evidencia.
    }
  },
});
