import history from './_history.js'
export default async function dashboard(req,res){
 res.setHeader('Cache-Control','private, no-store')
 const h=req.headers
 const secret=process.env.HOHE_REPORT_SECRET
 if(req.method!=='GET'||!secret||process.env.VERCEL_ENV!=='preview'||process.env.VERCEL_GIT_COMMIT_REF!=='preview/guide-insights-v2-1212'||![process.env.VERCEL_URL,process.env.VERCEL_BRANCH_URL,'hohe-local-guide-git-preview-guide-insi-c3b5b3-hohecityssd-7751.vercel.app'].includes(h.host)||!h.host.endsWith('-hohecityssd-7751.vercel.app'))return res.status(403).end()
 const {from,to}=req.query
 if(![from,to].every(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)))return res.status(400).end()
 try{
 const r=await fetch('https://hohe-local-guide.vercel.app/api/insights?'+new URLSearchParams({from,to}),{headers:{Authorization:'Bearer '+secret},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!r.ok)return res.status(r.status===400?400:502).end()
 const report=await r.json()
 if(report.preview!==false)return res.status(502).end()
 return res.status(200).json({...history,...report})
 }catch{return res.status(503).end()}
}