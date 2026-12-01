const test = require('node:test')
const assert = require('node:assert/strict')
const app = require('../server')

test('API pública, proteção de rota e arquivos da loja', async t => {
  const server = app.listen(0, '127.0.0.1')
  await new Promise((resolve, reject) => {
    server.once('listening', resolve)
    server.once('error', reject)
  })
  t.after(() => new Promise(resolve => {
    server.closeAllConnections?.()
    server.close(() => resolve())
  }))

  const base = `http://127.0.0.1:${server.address().port}`
  const health = await fetch(`${base}/api/saude`)
  assert.equal(health.status, 200)
  assert.equal((await health.json()).status, 'online')

  const privateRoute = await fetch(`${base}/api/usuarios`)
  assert.equal(privateRoute.status, 401)

  for (const path of ['/frontend/index.html', '/frontend/produto.html', '/img/promocao.webp']) {
    const response = await fetch(`${base}${path}`)
    assert.equal(response.status, 200, `${path} deve ser servido`)
  }
})
