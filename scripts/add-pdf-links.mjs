import {
  readdir,
  readFile,
  writeFile,
  access,
} from "node:fs/promises";

import path from "node:path";

const contentDir = "content";

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

const grades = await readdir(contentDir, {
  withFileTypes: true,
});

for (const grade of grades) {
  if (!grade.isDirectory() || !/^grade\d+$/.test(grade.name)) {
    continue;
  }

  const gradePath = path.join(contentDir, grade.name);

  const chapters = await readdir(gradePath, {
    withFileTypes: true,
  });

  for (const chapter of chapters) {
    if (!chapter.isDirectory()) continue;

    const match = chapter.name.match(/^chapter\d+/);
    if (!match) continue;

    const chapterNumber = match[0];

    const chapterPath = path.join(
      gradePath,
      chapter.name
    );

    const files = await readdir(chapterPath);

    const markdownFiles = files.filter(
      (file) =>
        file.startsWith(chapterNumber) &&
        file.endsWith(".md")
    );

    if (markdownFiles.length !== 1) continue;

    const markdownPath = path.join(
      chapterPath,
      markdownFiles[0]
    );

    const pdfDir = path.join(
      contentDir,
      "pdfs",
      grade.name,
      chapter.name
    );

    const complete = `${chapterNumber}-complete.pdf`;
    const student = `${chapterNumber}-student.pdf`;

    const pdfUrl =
      `../../pdfs/${grade.name}/${chapter.name}`;

    const original = await readFile(markdownPath, "utf8");

    // Remove previously generated buttons
    let markdown = original.replace(
      /<div class="pdf-buttons">[\s\S]*?<\/div>\s*/g,
      ""
    );

    // Identify YAML frontmatter
    const frontmatter = markdown.match(
      /^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/
    );

    if (!frontmatter) {
      console.log(`Missing frontmatter: ${chapter.name}`);
      continue;
    }

    const body = markdown.slice(frontmatter[0].length).trimStart();

    const hasComplete = await exists(
      path.join(pdfDir, complete)
    );

    const hasStudent = await exists(
      path.join(pdfDir, student)
    );

    if (body.trim() && hasComplete && hasStudent) {
      const buttons = `<div class="pdf-buttons">
  <a class="pdf-button pdf-complete" href="${pdfUrl}/${complete}">
    PDF — With Solutions
  </a>
  <a class="pdf-button pdf-student" href="${pdfUrl}/${student}">
    PDF — Without Solutions
  </a>
</div>`;

      markdown = `${frontmatter[0].trimEnd()}\n\n${buttons}\n\n${body}`;

      console.log(`Added buttons: ${chapter.name}`);
    } else {
      console.log(`Skipping: ${chapter.name}`);
    }

    if (markdown !== original) {
      await writeFile(markdownPath, markdown);
    }
  }
}
