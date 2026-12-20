import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync, readdirSync} from 'node:fs'
const read = p => readFileSync('dist/'+p,'utf8')
test('404 explains the error and is not indexed',()=>{
 const page=read('404.html')
 assert.match(page,/noindex/)
 assert.ok(page.includes('href="/"'))
})
test('search snippets identify the brand and its audience',()=>{
 const page=read('index.html')
 assert.match(page,/<title>Matrix Station [^<]*คลินิก/)
 assert.ok(!page.includes('พร้อมใช้'))
 assert.ok(read('llms.txt').includes('ต้นแบบ'))
})
test('release excludes unapproved board profiles',()=>{
 assert.ok(!existsSync('dist/images/board'))
 for(const file of readdirSync('dist/assets').filter(f=>f.endsWith('.js'))) {
  assert.ok(!/9 กรรมการ|คณะกรรมการบริษัท|images\/board\//.test(read('assets/'+file)))
 }
})
