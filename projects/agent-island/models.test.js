import test from 'node:test'
import assert from 'node:assert/strict'
import {endpoint,orchestrate,parsePlan} from './models.js'

test('HTTPS endpoints never carry credentials or duplicate paths',()=>{
 assert.equal(endpoint('https://example.org/v1/'),'https://example.org/v1/chat/completions')
 assert.equal(endpoint('https://example.org/v1/chat/completions'),'https://example.org/v1/chat/completions')
 for(const origin of ['http://example.org','https://example.org/?token=x','https://user@example.org'])assert.throws(()=>endpoint(origin))
})
test('Reject unknown roles, cycles and excess work',()=>{
 for(const tasks of [[{agent:5,task:'loop',deps:[0]}],[{agent:20,task:'unknown'}],Array(4).fill({agent:1,task:'extra'})])
 assert.throws(()=>parsePlan(JSON.stringify({tasks})))
})
test('Independent roles run concurrently and pass outputs downstream',async()=>{
 const task={brief:'策划夜读活动',live:true,events:[],flights:[]}
 const plan={tasks:[{agent:3,task:'预算'},{agent:5,task:'节目'},{agent:4,task:'复核',deps:[0,1]}]}
 let pending=0,peak=0
 await orchestrate(task,{},new AbortController().signal,()=>{},async(_,messages)=>{
 if(messages[0].content.includes('分解用户问题'))return JSON.stringify(plan)
 peak=Math.max(peak,++pending)
 await new Promise(r=>setTimeout(r,5))
 pending--
 return '节点输出'
 })
 assert.equal(peak,2)
 assert.equal(task.events.length,5)
 assert.deepEqual(task.events[3].deps,[1,2])
 assert.match(task.events[3].input,/节点输出/)
 assert.equal(task.live,false)
})
test('Cancellation stops dispatch',async()=>{
 const controller=new AbortController()
 const task={brief:'test',events:[],flights:[]}
 await assert.rejects(orchestrate(task,{},controller.signal,()=>{},async()=>{controller.abort();return 'x'}),{name:'AbortError'})
 assert.equal(task.events.length,1)
})
