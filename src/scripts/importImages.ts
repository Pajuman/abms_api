import { pool } from '../db/client'

import images from '../../src/analysis/images.json'

async function main() {
    for (const image of images) {
        await pool.query(
            `
            INSERT INTO images (
                image_id,
                file_name
            )
            VALUES (
                $1,
                $2
            )
            ON CONFLICT (image_id)
            DO UPDATE SET
                file_name = EXCLUDED.file_name
            `,
            [
                image.imageId,
                image.fileName,
            ]
        )
    }

    console.log(
        `Imported ${images.length} images`
    )

    process.exit(0)
}

main().catch(console.error)