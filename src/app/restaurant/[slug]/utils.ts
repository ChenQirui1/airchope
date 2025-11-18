import path from "path";
import fs from "fs";

interface RestaurantData {
  title: string;
  description: string;
  image?: string;
  content: string;
  [key: string]: string | number | boolean | undefined; // Replace 'any' with specific types
}

interface ContentElement {
  type: "br" | "header" | "text" | "list" | "paragraph";
  content?: string;
  parts?: Array<{ text: string; bold: boolean }>;
}

function parseFrontMatter(fileContents: string) {
  const frontMatterRegex = /^---\s*\n(.*?)\n---\s*\n(.*)/s;
  const match = fileContents.match(frontMatterRegex);

  if (!match) {
    return { data: {}, content: fileContents };
  }

  const [, frontMatter, content] = match;
  const data: Record<string, string> = {}; // Replace 'any' with Record<string, string>

  frontMatter.split("\n").forEach((line) => {
    const [key, ...valueParts] = line.split(":");
    if (key && valueParts.length) {
      const value = valueParts
        .join(":")
        .trim()
        .replace(/^['"]|['"]$/g, "");
      data[key.trim()] = value;
    }
  });

  return { data, content: content.trim() };
}

async function getRestaurantData(slug: string): Promise<RestaurantData | null> {
  try {
    const filePath = path.join(
      process.cwd(),
      "content",
      "restaurants",
      `${slug}.md`
    );
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = parseFrontMatter(fileContents);

    return {
      title: data.title || "Untitled",
      description: data.description || "",
      image: data.image,
      content,
      ...data,
    };
  } catch {
    return null;
  }
}

// Parse markdown content into structured data
const parseContent = (content: string): ContentElement[] => {
  return content.split("\n").map((line) => {
    const trimmedLine = line.trim();

    if (!trimmedLine) {
      return { type: "br" };
    }

    // Headers
    if (trimmedLine.startsWith("**") && trimmedLine.endsWith("**")) {
      return {
        type: "header",
        content: trimmedLine.slice(2, -2),
      };
    }

    // Bold text
    if (trimmedLine.includes("**")) {
      const parts = trimmedLine.split("**");
      return {
        type: "text",
        parts: parts.map((part, partIndex) => ({
          text: part,
          bold: partIndex % 2 === 1,
        })),
      };
    }

    // List items
    if (trimmedLine.startsWith("- ")) {
      return {
        type: "list",
        content: trimmedLine.slice(2),
      };
    }

    // Regular paragraphs
    return {
      type: "paragraph",
      content: trimmedLine,
    };
  });
};

export { getRestaurantData, parseContent, parseFrontMatter };
export type { RestaurantData, ContentElement };
