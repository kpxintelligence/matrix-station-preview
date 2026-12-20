import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read = path => readFileSync(`dist/${path}`, 'utf8')
const home = read('index.html')
test('non-JS visitors see the brand, scope and product status', () => {
 const body = home.split('<body>')[1]
 assert.match(body, /<h1>Matrix Station/)
 for(const s of ['LabMatrix 360°','HealthLiving 360°','Wendy AI','กำลังพัฒนา','ต้นแบบ']) assert.ok(body.includes(s), s)
})
test('production metadata and discovery files', () => {
 assert.match(home,/rel="canonical" href="https:\/\/matrixstationth.com\/"/)
 const data = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
 assert.deepEqual(data['@graph'].map(x=>x['@type']),['Organization','WebSite'])
 assert.ok(read('robots.txt').includes('Sitemap: https://matrixstationth.com/sitemap.xml'))
 assert.ok(read('sitemap.xml').includes('<loc>https://matrixstationth.com/</loc>'))
 assert.match(read('llms.txt'),/^# Matrix Station/)
})
