import { promises as fs } from 'fs'
import path from 'path'
import { validateFormShape } from '../../utils/form-utils' // path relative to app/api

const DB = path.join(process.cwd(), 'forms.json')

export async function GET() {
  try {
    const raw = await fs.readFile(DB, 'utf-8')
    const data = JSON.parse(raw)
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch {
    // File missing -> return empty array
    return new Response(JSON.stringify([]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

export async function POST(req) {
  try {
    const bodyText = await req.text()
    const parsed = JSON.parse(bodyText)

    if (!validateFormShape(parsed)) {
      return new Response(JSON.stringify({ error: 'Invalid form shape' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    await fs.writeFile(DB, JSON.stringify(parsed, null, 2), 'utf-8')

    return new Response(JSON.stringify({ ok: true }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message || 'Save failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
