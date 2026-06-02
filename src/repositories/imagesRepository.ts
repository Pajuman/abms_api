import { pool } from '../db/client'

export async function getImagesMap() {
    const result = await pool.query(`
        SELECT *
        FROM images
    `)

    return new Map(
        result.rows.map((row) => [
            row.image_id,
            row.file_name,
        ])
    )
}