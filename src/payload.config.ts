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
    Plans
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
        "payload-media": true
      },
      bucket: "payload_media",
      config: {
        forcePathStyle: true,
        endpoint: "https://dagxudqpgwjgdylzmwpu.supabase.co/storage/v1/s3",
        credentials: {
          accessKeyId: "7783a958ce31794950ba5bf98f7f9193",
          secretAccessKey: "7add044a0d464ad5b70188483812a8b28776d5ae5810f81dbabd1ab559d0975e"
        },
        region: "us-west-1"
      }
    }),
  ],
})
