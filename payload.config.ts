import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";

import { CuratedLinks } from "./collections/CuratedLinks.ts";
import { Media } from "./collections/Media.ts";
import { Posts } from "./collections/Posts.ts";
import { PostMetrics } from "./collections/PostMetrics.ts";
import { Projects } from "./collections/Projects.ts";
import { Comments } from "./collections/Comments.ts";
import { Tags } from "./collections/Tags.ts";
import { Users } from "./collections/Users.ts";
import { StartHere } from "./globals/StartHere.ts";
import { SiteSettings } from "./globals/SiteSettings.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// On Vercel the MongoDB Atlas integration provides MONGODB_URI.
const databaseUri = process.env.DATABASE_URI || process.env.MONGODB_URI;
const payloadSecret = process.env.PAYLOAD_SECRET;
const blobReadWriteToken = process.env.BLOB_READ_WRITE_TOKEN;
const isVercel = Boolean(process.env.VERCEL || process.env.VERCEL_ENV);

if (!databaseUri) {
  throw new Error("DATABASE_URI or MONGODB_URI is required");
}

if (!payloadSecret) {
  throw new Error("PAYLOAD_SECRET is required");
}

if (isVercel && !blobReadWriteToken) {
  throw new Error("BLOB_READ_WRITE_TOKEN is required for media uploads on Vercel");
}

export default buildConfig({
  admin: {
    suppressHydrationWarning: true,
    user: "users",
    importMap: {
      baseDir: path.resolve(dirname),
      importMapFile: path.resolve(dirname, "app/(payload)/admin/importMap.js"),
    },
  },
  collections: [
    Users,
    Media,
    Tags,
    Posts,
    CuratedLinks,
    PostMetrics,
    Projects,
    Comments,
  ],
  db: mongooseAdapter({
    url: databaseUri,
    // The Atlas MONGODB_URI has no database name, so mongoose would use "test".
    connectOptions: { dbName: "blog" },
  }),
  editor: lexicalEditor(),
  globals: [SiteSettings, StartHere],
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(blobReadWriteToken),
      clientUploads: true,
      collections: {
        media: {
          prefix: "media",
        },
      },
      token: blobReadWriteToken,
    }),
  ],
  secret: payloadSecret,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
