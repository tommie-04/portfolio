// Local task recipes. Input is always treated as text, including arithmetic.
export const examples=['帮我规划东京三日游，预算 4500 元','用一句话解释 RAG','计算 128 × 36 + 99','制定 5 天的 SQL 学习计划']
export const limit=60
const segmenter=new Intl.Segmenter('zh',{granularity:'grapheme'})
export const chars=s=>Array.from(segmenter.segment(s),part=>part.segment)
const cities={
 东京:['浅草寺 → 晴空塔','明治神宫 → 涩谷','上野公园 → 秋叶原','高尾山 → 新宿','筑地 → 台场'],
 上海:['豫园 → 外滩','武康路 → 安福路','苏州河 → M50','静安寺 → 愚园路','陆家嘴 → 滨江'],
 广州:['陈家祠 → 沙面','越秀公园 → 北京路','广东省博物馆 → 广州塔','白云山 → 云台花园','永庆坊 → 荔枝湾'],
 深圳:['莲花山 → 市民中心','南头古城 → 深圳湾','大梅沙 → 盐田海滨栈道','华侨城 → 欢乐海岸','大鹏所城 → 较场尾'],
 北京:['故宫 → 景山','天坛 → 前门','颐和园 → 圆明园','慕田峪长城','北海公园 → 什刹海'],
 京都:['清水寺 → 祇园','岚山 → 竹林','伏见稻荷 → 东福寺','金阁寺 → 龙安寺','银阁寺 → 哲学之道']
}
const concepts=[
 ['RAG',/rag\b|检索增强/i,'先从知识库找出与问题相关的资料，再把资料连同问题交给模型生成回答。'],
 ['MCP',/mcp\b/i,'MCP 是让 AI 应用以统一方式连接外部工具、数据和提示模板的协议。'],
 ['多 Agent',/多\s*agent|多智能体|multi.?agent/i,'多个智能体按各自职责并行或接力处理子任务，通过共享结果完成同一个目标。'],
 ['Agent',/agent|智能体/i,'Agent 根据目标选择下一步动作，调用工具并观察结果，直到完成任务或需要更多信息。'],
 ['Redis',/redis/i,'Redis 是以内存为主的数据存储系统，常用于缓存、计数和消息传递。'],
 ['SQL',/sql/i,'SQL 是用来查询和管理关系型数据库中数据的语言。'],
 ['任务编排',/编排|orchestrat/i,'任务编排负责把目标拆成步骤，决定哪些可以并行、哪些必须等待，以及出错后如何重试。']
]
function calculate(input){
 const expr=input.normalize('NFKC').replace(/^(帮我|请|算一下|算算|计算|算|求|一下|\s)+/,'').replace(/[=?？。\s]*$|等于多少[?？]?$/g,'').replace(/\s+/g,'').replace(/[xX×]/g,'*').replace(/÷/g,'/')
 if(!/^-?\d+(?:\.\d+)?(?:[+*/-]-?\d+(?:\.\d+)?)+$/.test(expr))return
 const parts=expr.match(/^-?\d+(?:\.\d+)?|[+*/-]-?\d+(?:\.\d+)?/g)
 const terms=[Number(parts.shift())]
 for(const part of parts){
 const n=Number(part.slice(1)),op=part[0]
 if(op==='/'&&!n)return '除数不能为零，请换一个除数。'
 if(op==='*'||op==='/')terms.push(op==='*'?terms.pop()*n:terms.pop()/n)
 else terms.push(op==='+'?n:-n)
 }
 const sum=terms.reduce((a,b)=>a+b)
 if(!Number.isFinite(sum)||Math.abs(sum)>Number.MAX_SAFE_INTEGER)return '数值过大，请使用较小的数字。'
 const value=Number(sum.toPrecision(12))
 return expr.replaceAll('*',' × ').replaceAll('/',' ÷ ')+' '+(sum===value?'=':'≈')+' '+value
}
function recipe(q){
 const arithmetic=calculate(q)
 if(arithmetic)return ['算式求值',2,'选择计算器','Calculator',3,'计算表达式',arithmetic]
 const city=Object.keys(cities).find(c=>q.includes(c))
 const token=q.match(/(\d+|[一二两三四五六七八九十])\s*[天日]/)?.[1]
 const days=token?Number(token)||'零一二三四五六七八九十'.indexOf(token.replace('两','二')):3
 if(city&&!/天气|实时|气温/.test(q)&&/游|旅行|规划|行程|玩|攻略|路线|景点/.test(q)){
 const budget=Number(q.match(/(?:预算|¥|￥)\s*(\d+)/)?.[1]||q.match(/(\d+)\s*元/)?.[1])
 const answer=days<1||days>5?'可以先选 1–5 天的行程，你想在'+city+'玩几天？':
 city+' · '+days+' 日路线\n'+cities[city].slice(0,days).map((v,i)=>'D'+(i+1)+'  '+v).join('\n')+(budget?'\n按 ¥'+budget+' 均分，每天约 ¥'+Math.floor(budget/days)+'。':'')
 return ['旅行规划',1,'检索景点',city+' · '+days+' 天',5,'编排行程',answer]
 }
 if(/学[习会]|入门|复习/.test(q)){
 const topic=q.replace(/\d+\s*天|[一二三四五六七]天|请|给我|帮我|为我|制定|做个|一个|规划|的|安排|如何|怎么|学习|学会|复习|入门|计划|[，。？?]/g,'').trim()||'新主题'
 const blocks=['梳理概念，写下三个问题','跟练最小示例','独立实现小功能','排查一个常见错误','完成迷你项目','补充测试与文档','复盘并讲解']
 const n=Math.max(1,Math.min(7,days))
 return ['学习规划',7,'提取目标',topic,5,'拆分练习',topic+' · '+n+' 天\n'+blocks.slice(0,n).map((v,i)=>'D'+(i+1)+'  '+v).join('\n')]
 }
 const hit=concepts.find(([,re])=>re.test(q))
 if(hit)return ['概念问答',1,'检索术语',hit[0],5,'整理解释',hit[2]]
 return ['澄清需求',7,'提取主题',q,5,'整理追问','想先试哪一类？我可以解释 RAG、MCP 等技术术语，计算四则算式，安排学习计划，或规划东京、京都、北京、上海、广州和深圳的短途旅行。']
}

// Durations are presentation time. A node starts after its last dependency.
export function taskFor(q){
 const [intent,source,lookup,context,worker,action,reply]=recipe(q)
 const events=[]
 function step(agent,title,tool,input,output,deps=[],seconds=1.5){
 const start=Math.max(0,...deps.map(d=>events[d].end))
 const id=events.length
 events.push({id,agent,start,end:start+seconds,title,tool,input,output,deps})
 return id
 }
 const root=step(0,'识别目标','Plan',q,intent+' · '+lookup+' → '+action)
 let draft
 if(intent==='澄清需求'){
 const topic=step(7,'提取主题','Context',q,context,[root])
 draft=step(0,'确定追问方向','Clarify',context,reply,[topic])
 }else if(intent==='算式求值'){
 const route=step(2,lookup,'Tool Router',q,context,[root])
 draft=step(3,action,'Calculator',q,reply,[route],2)
 }else if(intent==='旅行规划'){
 const send=step(6,'分派行程任务','Dispatch',q,context,[root],1)
 const places=step(1,lookup,'Local Guide',context,reply.split('\n').filter(s=>s.startsWith('D')).join('、')||reply,[send],2.5)
 const constraints=step(7,'提取天数','Context',q,context,[send])
 const deps=[places,constraints]
 if(reply.includes('每天约')){
 const budget=step(2,'选择计算器','Tool Router',q,'Calculator',[send],1)
 deps.push(step(3,'分配每日预算','Daily Budget',context,reply.split('\n').at(-1),[budget],2))
 }
 draft=step(worker,action,'Itinerary',deps.map(d=>events[d].output).join(' · '),reply,deps,2)
 }else if(intent==='学习规划'){
 const topic=step(7,'提取学习目标','Context',q,context,[root])
 const days=step(3,'分配学习时间','Schedule',q,reply.split('\n')[0],[root],2)
 draft=step(worker,action,'Study Plan',context,reply,[topic,days],2.5)
 }else{
 const search=step(1,lookup,'Glossary',context,reply,[root],2)
 draft=step(worker,action,'Compose',events[search].output,reply,[search])
 }
 if(intent!=='澄清需求')draft=step(4,'校验回复','Verify',events[draft].output,reply.trim()?'已检查回复内容':'缺少内容',[draft])
 if(intent==='旅行规划'||intent==='学习规划')draft=step(4,'递交结果','Handoff',intent,reply,[draft],4)
 step(0,'汇总回复','Respond',intent,reply,[draft],1)
 const flights=events.flatMap(e=>e.deps.filter(d=>events[d].agent!==e.agent).map(d=>[events[d].agent,e.agent,e.start-.5]))
 return {events,flights,brief:q,duration:events.at(-1).end,reply,intent}
}
