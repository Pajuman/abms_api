import { pool } from '../db/client'
import { getImagesMap } from './imagesRepository'

export async function getAnalysis() {
    const imagesMap =
        await getImagesMap()

    const result = await pool.query(`
        SELECT block_data
        FROM analysis_blocks
        ORDER BY
            (block_data->>'order')::int
    `)

    return {
        title: 'analysis.docx',
        blocks: result.rows.map((row) => {
            const block = row.block_data

            if (
                block.type === 'image' &&
                block.metadata?.imageId
            ) {
                const fileName =
                    imagesMap.get(
                        block.metadata.imageId
                    )

                return {
                    ...block,
                    metadata: {
                        ...block.metadata,
                        fileName,
                    },
                }
            }

            return block
        })
    }
}