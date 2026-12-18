import { defineConfig, devices } from "@playwright/test";
export default defineConfig({testDir:"./tests",fullyParallel:true,workers:1,reporter:"list",use:{baseURL:"http://127.0.0.1:3000",trace:"retain-on-failure"},projects:[{name:"desktop",use:{...devices["Desktop Chrome"],channel:"chrome"}},{name:"mobile",use:{...devices["Pixel 7"],channel:"chrome"}}],webServer:{command:"pnpm exec next dev --hostname 127.0.0.1",url:"http://127.0.0.1:3000",reuseExistingServer:!process.env.CI,timeout:120_000}});

