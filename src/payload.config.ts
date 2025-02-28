// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Plans } from './collections/Plans'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
import { s3Storage } from '@payloadcms/storage-s3'
import { Servers } from './collections/Servers'
import { Services } from './collections/Services'
import { s3AccessKeyId, s3Bucket, s3Endpoint, s3Region, s3SecretAccessKey } from './lib/config'
import { ServiceTags } from './collections/ServiceTags'

export default buildConfig({
  routes: {
    admin: "/Q8LnVWFzgq7c2CwKcBf2",
  },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Plans,
    Servers,
    Services,
    ServiceTags
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
    schemaName: "payload"
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    s3Storage({
      collections: {
        "media": true,
      },
      bucket: s3Bucket || "",
      config: {
        forcePathStyle: true,
        endpoint: s3Endpoint,
        credentials: {
          accessKeyId: s3AccessKeyId || "",
          secretAccessKey: s3SecretAccessKey || "",
        },
        region: s3Region
      }
    }),
  ],
})
