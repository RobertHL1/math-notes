import { chromium } from "playwright";
import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const baseUrl =
  process.env.QUARTZ_BASE_URL || "http://localhost:8080";
const contentDir = "content";
const pdfDir = "pdfs";

async function findChapters() {
  const chapters = [];

  const grades = await readdir(contentDir, {
    withFileTypes: true,
  });

  for (const grade of grades) {
    if (!grade.isDirectory() || !/^grade\d+$/.test(grade.name)) {
      continue;
    }

    const gradePath = path.join(contentDir, grade.name);
    const folders = await readdir(gradePath, {
      withFileTypes: true,
    });

    for (const folder of folders) {
      if (!folder.isDirectory()) continue;

      const match = folder.name.match(/^chapter\d+/);
      if (!match) continue;

      const chapterNumber = match[0];
      const chapterPath = path.join(gradePath, folder.name);

      const outputDir = path.join(
        pdfDir,
        grade.name,
        folder.name
      );

      // Create directories without removing existing files
      await mkdir(path.join(outputDir, "worksheets"), {
        recursive: true,
      });

      const files = await readdir(chapterPath);

      const markdownFiles = files.filter(
        (file) =>
          file.startsWith(chapterNumber) &&
          file.endsWith(".md")
      );

      if (markdownFiles.length === 0) continue;

      if (markdownFiles.length > 1) {
        console.warn(`Multiple chapter files in ${chapterPath}`);
        continue;
      }

      const file = markdownFiles[0];

      const markdown = await readFile(
        path.join(chapterPath, file),
        "utf8"
      );

      // Ignore YAML frontmatter when checking for content
      const body = markdown
        .replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "")
        .trim();

      if (!body) {
        console.log(`Skipping empty chapter: ${folder.name}`);
        continue;
      }

      const filename = path.basename(file, ".md");
      const chapterUrl =
        filename === folder.name
          ? `${baseUrl}/${grade.name}/${folder.name}/`
          : `${baseUrl}/${grade.name}/${folder.name}/${filename}`;
      chapters.push({
        grade: grade.name,
        chapter: folder.name,
        url: chapterUrl,
        output: path.join(outputDir, chapterNumber),
      });
    }
  }

  return chapters.sort((a, b) =>
    a.output.localeCompare(b.output)
  );
}

const chapters = await findChapters();


const browser = await chromium.launch();

async function generateChapter({ grade, chapter, url, output }) {
  console.log(`\nGenerating ${grade}/${chapter}...`);

  const page = await browser.newPage();

  try {
    await page.emulateMedia({
      media: "screen",
      colorScheme: "light",
    });

    const response = await page.goto(url, {
      waitUntil: "networkidle",
    });

    console.log("Requested URL:", url);
    console.log("Final URL:", page.url());
    console.log("HTTP status:", response?.status());
    console.log("Page title:", await page.title());
    console.log("Callouts:", await page.locator(".callout").count());

    // Remove website navigation
    await page.evaluate(() => {
      const article = document.querySelector("article");
      const title = document.querySelector("h1");

      if (!article) {
        throw new Error("Could not find chapter content.");
      }

      const content = document.createElement("main");

      if (title && !article.contains(title)) {
        content.appendChild(title.cloneNode(true));
      }

      content.appendChild(article);
      document.body.replaceChildren(content);
      // Remove PDF download buttons from printed notes
      document.querySelectorAll(".pdf-buttons").forEach((element) => {
        element.remove();
      });

      // Expand all callouts
      document.querySelectorAll("details").forEach((element) => {
        element.open = true;
      });

      document.querySelectorAll(".callout").forEach((element) => {
        element.classList.remove("is-collapsed");
      });

      // Load all images
      document.querySelectorAll("img").forEach((image) => {
        image.loading = "eager";
      });
    });

    // Set the viewport to the printable width of a Letter page
    await page.setViewportSize({
      width: 720,
      height: 1056,
    });

    // Shared PDF formatting
    await page.addStyleTag({
      content: `
      html, body, main, article {
        width: 100% !important;
        max-width: none !important;
        height: auto !important;
        margin: 0 !important;
        padding: 0 !important;
        display: block !important;
        overflow: visible !important;
        background: white !important;
      }

      body {
        font-size: 12pt !important;
        line-height: 1.45;
        color: black;
      }

      p, li, td, th, .callout-title {
        font-size: 12pt !important;
      }

      h1, h2, h3, h4 {
        font-size: 12pt !important;
        break-after: avoid;
      }

      .callout {
        break-inside: avoid;
        margin: 12pt 0 !important;
      }

      .callout-content {
        display: block !important;
        visibility: visible !important;
        height: auto !important;
        max-height: none !important;
        overflow: visible !important;
        opacity: 1 !important;
      }

      .callout-fold {
        display: none !important;
      }

      img {
        display: block;
        max-width: 100% !important;
        max-height: 350px;
        width: auto;
        height: auto;
        object-fit: contain;
        margin: 10pt auto;
        break-inside: avoid;
      }

      table, .katex-display, mjx-container {
        break-inside: avoid;
      }

      .example-with-space {
        break-inside: avoid;
        display: flow-root;
      }

      .working-space {
        display: block;
        width: 100%;
        background: white;
        border: none;
      }

      * {
        animation: none !important;
        transition: none !important;
      }
    `,
    });

    // Wait for fonts and images
    await page.evaluate(async () => {
      await document.fonts.ready;

      await Promise.all(
        [...document.images].map((img) =>
          img.decode().catch(() => { })
        )
      );
    });

    // Shared PDF settings
    const pdfOptions = {
      format: "Letter",
      printBackground: true,

      margin: {
        top: "0.5in",
        bottom: "0.6in",
        left: "0.5in",
        right: "0.5in",
      },

      displayHeaderFooter: true,
      headerTemplate: "<span></span>",

      footerTemplate: `
      <div style="
        width: 100%;
        text-align: right;
        font-size: 12pt;
        padding-right: 0.5in;
        color: #555;
      ">
        <span class="pageNumber"></span>
      </div>
    `,
    };

    // ----------------------------------------
    // COMPLETE VERSION
    // ----------------------------------------

    await page.pdf({
      ...pdfOptions,
      path: `${output}-complete.pdf`,
    });

    console.log("Complete PDF generated.");

    // ----------------------------------------
    // STUDENT VERSION
    // ----------------------------------------

    const counts = await page.evaluate(() => {
      const cm = 96 / 2.54;

      // Adjust these values to change working space
      const minSpace = 4 * cm;
      const maxSpace = 12 * cm;

      const callouts = [...document.querySelectorAll(".callout")];

      const getTitle = (element) =>
        element
          .querySelector(".callout-title")
          ?.textContent.trim() ?? "";

      const examples = callouts.filter((element) =>
        element.dataset.callout === "example" ||
        /^Example\b/i.test(getTitle(element))
      );

      const solutions = callouts.filter((element) =>
        /^(Solution|Answer)\b/i.test(getTitle(element)) ||
        element.dataset.callout === "solution" ||
        element.dataset.callout === "answer"
      );

      // Measure solutions before removing them
      const heights = new Map();

      for (const example of examples) {
        const next = example.nextElementSibling;

        if (solutions.includes(next)) {
          heights.set(example, next.getBoundingClientRect().height);
        }
      }

      // Remove solution callouts entirely
      for (const solution of solutions) {
        solution.remove();
      }

      // Add blank working space after every example
      for (const example of examples) {
        const solutionHeight = heights.get(example) ?? minSpace;

        const spaceHeight = Math.max(
          minSpace,
          Math.min(solutionHeight, maxSpace)
        );

        const wrapper = document.createElement("div");
        wrapper.className = "example-with-space";

        const space = document.createElement("div");
        space.className = "working-space";
        space.style.height = `${spaceHeight}px`;

        example.before(wrapper);
        wrapper.appendChild(example);
        wrapper.appendChild(space);
      }

      return {
        examples: examples.length,
        solutions: solutions.length,
      };
    });

    console.log(`Examples found: ${counts.examples}`);
    console.log(`Solutions removed: ${counts.solutions}`);


    await page.pdf({
      ...pdfOptions,
      path: `${output}-student.pdf`,
    });

    console.log("Student PDF generated.");

  } finally {
    await page.close();
  }
}

try {
  for (const chapter of chapters) {
    try {
      await generateChapter(chapter);
    } catch (error) {
      console.error(`Failed: ${chapter.chapter}`);
      console.error(error.message);
      process.exitCode = 1;
    }
  }

  console.log("\nPDF generation finished.");
} finally {
  await browser.close();
}
