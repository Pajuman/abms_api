import Fastify from 'fastify'
import { pool } from './db/client'
import {
    getAllAnalysisBlocks,
} from './repositories/analysisBlocksRepository'
import path from 'node:path'
import fastifyStatic from '@fastify/static'
import {
    getAnalysis,
} from './repositories/analysisRepository'

const app = Fastify()

app.get('/health', async () => {
    return {
        status: 'ok',
    }
})

app.get('/analysis', async () => {
    return getAnalysis()
})

app.get('/db-test', async () => {
    const result = await pool.query(
        'SELECT NOW()'
    )

    return result.rows[0]
})

app.register(fastifyStatic, {
    root: path.join(
        process.cwd(),
        'public'
    ),
    prefix: '/',
})

const start = async () => {
    await app.listen({
        port: 3000,
        host: '0.0.0.0',
    })

    console.log('Server running on port 3000')
}


app.get('/analysis-blocks', async () => {
    return getAllAnalysisBlocks()
})

start()