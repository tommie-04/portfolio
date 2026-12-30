import test from 'node:test'
import assert from 'node:assert/strict'
import {taskFor,chars,examples} from './instructions.js'

test('Only trips with budgets require a budget calculation',()=>{
 const plain=taskFor('东京三日游')
 const priced=taskFor('东京三日游，预算 4500 元')
 assert(!plain.events.some(e=>e.tool==='Daily Budget'))
 assert(priced.events.some(e=>e.tool==='Daily Budget'))
 assert.match(priced.reply,/1500/)
})

test('Every dependency finishes before its consumer starts; replay is deterministic',()=>{
 for(const q of [...examples,'你好','东京三日游']){
 const task=taskFor(q)
 assert.deepEqual(task,taskFor(q))
 const {events,duration,reply}=task
 for(const e of events){
 if(e.id)assert(e.start>=events[e.id-1].start)
 for(const d of e.deps)assert(d<e.id&&events[d].end<=e.start)
 }
 assert.equal(events.at(-1).end,duration)
 assert.equal(events.at(-1).output,reply)
 }
})

test('Arithmetic, unsupported requests and character counting',()=>{
 assert.match(taskFor('2+3*4').reply,/14$/)
 assert.match(taskFor('10÷0').reply,/除数/)
 assert.equal(taskFor('你好').intent,'澄清需求')
 assert.equal(chars('你好👨‍👩‍👧‍👦').length,3)
})
