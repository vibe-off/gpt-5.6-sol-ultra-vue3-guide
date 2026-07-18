# Vue 3 × AI Learning Guide

**English** | [简体中文](./README.zh-CN.md)

> **Acknowledgment:** Built with GPT-5.6 Sol Ultra. Thanks to GPT-5.6 Sol Ultra for its contributions to this project.

A Chinese-language VitePress course for university students. It builds on HTML, CSS, and JavaScript, uses Vue 3 as the main application framework, and applies AI to explanation, debugging, review, and migration exercises—without replacing independent thinking.

Read online: <https://vibe-off.github.io/gpt-5.6-sol-ultra-vue3-guide/>

## Course Structure

- A 12-week path: Web foundations → JavaScript → Vue 3 → engineering delivery
- Three progressive projects and one comprehensive capstone project
- A debugging playbook, prompt cards, cheat sheets, and teacher assessment rubrics
- Every AI-generated result must pass four gates: explainable, runnable, verifiable, and editable

## Local Development

Node.js 22.18 or later is required. Node.js 24 is recommended.

```bash
npm ci
npm run dev
```

The development site always runs at <http://localhost:5173/>. `npm run dev` is the only command needed to start the development server.

## Quality Checks

```bash
npm run validate
npm run preview
```

`validate` runs the Vue/TypeScript type check, course-content and local-link checks, the VitePress production build, and generated-site link and asset checks. `npm audit` should currently report zero known vulnerabilities.

This project currently uses VitePress 1.6.4. Its default dependency chain uses Vite 5, which contains known development-server vulnerabilities, so this project applies an npm override for Vite 6.4.3 that has been verified through build and runtime checks. Remove this temporary override when a stable VitePress release natively adopts a patched Vite version.

## Deployment

After a push to `main`, [GitHub Actions](https://github.com/vibe-off/gpt-5.6-sol-ultra-vue3-guide/actions) builds and deploys the site to GitHub Pages using the repository subpath. Pull requests and other branches run the same read-only quality checks without deploying.

The framework-version snapshot and verified sources are recorded on the site's “Course Guide” and “Official Resources and Version Notes” pages. Verify them again before formally teaching the course.
