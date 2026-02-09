import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding LinkBoard...\n");

  const password = await hash("password123", 12);

  const user = await prisma.user.upsert({
    where: { email: "adambagrilafia@gmail.com" },
    update: {},
    create: {
      name: "Lafia Adam",
      email: "adambagrilafia@gmail.com",
      hashedPassword: password,
    },
  });

  const devCollection = await prisma.collection.create({
    data: {
      name: "Dev Tools",
      emoji: "⚡",
      color: "#E07A5F",
      position: 0,
      userId: user.id,
    },
  });

  const designCollection = await prisma.collection.create({
    data: {
      name: "Design Inspiration",
      emoji: "🎨",
      color: "#81B29A",
      position: 1,
      userId: user.id,
    },
  });

  const learnCollection = await prisma.collection.create({
    data: {
      name: "Learning",
      emoji: "📚",
      color: "#F2CC8F",
      position: 2,
      userId: user.id,
    },
  });

  const readCollection = await prisma.collection.create({
    data: {
      name: "Read Later",
      emoji: "📖",
      color: "#3D405B",
      position: 3,
      userId: user.id,
    },
  });

  // Dev Tools links
  const devLinks = [
    { url: "https://nextjs.org", title: "Next.js", description: "The React Framework for the Web", favicon: "https://nextjs.org/favicon.ico" },
    { url: "https://tailwindcss.com", title: "Tailwind CSS", description: "Rapidly build modern websites without ever leaving your HTML", favicon: "https://tailwindcss.com/favicons/favicon.ico" },
    { url: "https://prisma.io", title: "Prisma", description: "Next-generation Node.js and TypeScript ORM", favicon: "https://prisma.io/favicon.ico" },
    { url: "https://vercel.com", title: "Vercel", description: "Develop. Preview. Ship.", favicon: "https://vercel.com/favicon.ico" },
    { url: "https://github.com", title: "GitHub", description: "Where the world builds software", favicon: "https://github.com/favicon.ico" },
  ];

  for (let i = 0; i < devLinks.length; i++) {
    await prisma.link.create({
      data: { ...devLinks[i], position: i, collectionId: devCollection.id, userId: user.id },
    });
  }

  // Design links
  const designLinks = [
    { url: "https://dribbble.com", title: "Dribbble", description: "Discover the world's top designers & creatives", favicon: "https://dribbble.com/favicon.ico" },
    { url: "https://www.awwwards.com", title: "Awwwards", description: "Website Awards — Best Web Design Trends", favicon: "https://www.awwwards.com/favicon.ico" },
    { url: "https://fonts.google.com", title: "Google Fonts", description: "Making the web more beautiful, fast, and open", favicon: "https://fonts.google.com/favicon.ico" },
  ];

  for (let i = 0; i < designLinks.length; i++) {
    await prisma.link.create({
      data: { ...designLinks[i], position: i, collectionId: designCollection.id, userId: user.id },
    });
  }

  // Learning links
  const learnLinks = [
    { url: "https://react.dev", title: "React Docs", description: "The library for web and native user interfaces", favicon: "https://react.dev/favicon.ico" },
    { url: "https://www.typescriptlang.org", title: "TypeScript", description: "JavaScript with syntax for types", favicon: "https://www.typescriptlang.org/favicon-32x32.png" },
    { url: "https://developer.mozilla.org", title: "MDN Web Docs", description: "Resources for developers, by developers", favicon: "https://developer.mozilla.org/favicon.ico" },
  ];

  for (let i = 0; i < learnLinks.length; i++) {
    await prisma.link.create({
      data: { ...learnLinks[i], position: i, collectionId: learnCollection.id, userId: user.id },
    });
  }

  // Read Later links
  const readLinks = [
    { url: "https://blog.pragmaticengineer.com", title: "The Pragmatic Engineer", description: "Observations across the software engineering industry", favicon: "https://blog.pragmaticengineer.com/favicon.ico" },
    { url: "https://overreacted.io", title: "Overreacted", description: "Personal blog by Dan Abramov", favicon: "https://overreacted.io/favicon.ico" },
  ];

  for (let i = 0; i < readLinks.length; i++) {
    await prisma.link.create({
      data: { ...readLinks[i], position: i, collectionId: readCollection.id, userId: user.id },
    });
  }

  console.log("✅ User created");
  console.log("✅ 4 collections with 13 links created");
  console.log("\n🎉 Seed complete!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
