import { Express } from "express";
import fs from "fs";
import path from "path";

export function registerModules(app: Express) {
    const modulesPath = path.join(__dirname, "../modules");
    const modules = fs.readdirSync(modulesPath);

    modules.forEach((module) => {
        const routeFile = path.join(modulesPath, module, "route.ts");
        const routeFileJs = path.join(modulesPath, module, "route.js"); // untuk build hasil transpile

        if (fs.existsSync(routeFile) || fs.existsSync(routeFileJs)) {
            const routePath = fs.existsSync(routeFile) ? routeFile : routeFileJs;
            const routes = require(routePath).default;

            if (routes) {
                app.use(`/${module}`, routes);
                console.log(`✅ Registered module: ${module}`);
            }
        }
    });
}
