export default async function lookup(req,res){
 const q=req.query.q
 if(typeof q!=='string'||!/^[a-z0-9 -]{3,55}$/i.test(q))return res.status(400).end()
 try{
 const r=await fetch('https://api.fda.gov/food/enforcement.json?'+new URLSearchParams({search:'product_description:"'+q+'"',sort:'report_date:desc',limit:'4'}),{signal:AbortSignal.timeout(8000)})
 if(!r.ok)return res.status(r.status===404?404:503).end()
 res.json({text:(await r.json()).results.map(x=>[x.report_date,x.recall_number,x.product_description.slice(0,160),x.code_info.slice(0,300)].join(' • ')).join('\n\n'),url:r.url})
 }catch{res.status(503).end()}
}
