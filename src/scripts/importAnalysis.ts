import { pool } from '../db/client'

import rawAnalysis from '../../src/analysis/analysis.json'

async function main() {
    const blocks = rawAnalysis.blocks

    for (const block of blocks) {
        await pool.query(
            `
            INSERT INTO analysis_blocks (
                id,
                type,
                block_data
            )
            VALUES (
                $1,
                $2,
                $3::jsonb
            )
            ON CONFLICT (id)
            DO UPDATE SET
                type = EXCLUDED.type,
                block_data = EXCLUDED.block_data
            `,
            [
                block.id,
                block.type,
                JSON.stringify(block),
            ]
        )
    }

    console.log(
        `Imported ${blocks.length} blocks`
    )

    process.exit(0)
}

main().catch(console.error)