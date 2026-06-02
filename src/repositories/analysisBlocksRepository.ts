import { pool } from '../db/client'

export async function getAllAnalysisBlocks() {
    const result = await pool.query(`
        SELECT block_data
        FROM analysis_blocks
        ORDER BY
            (block_data->>'order')::int
    `)

    return result.rows.map(
        (row) => row.block_data
    )
}