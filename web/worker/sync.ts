// Pairing uses an expiring, single-use capability. No cookies or user IDs.
const hex = async (token: string) => {
 const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
 return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
}
const tokenOK = (x: unknown): x is string => typeof x === "string" && /^[A-Za-z0-9_-]{43}$/.test(x)
const boxOK = (x: unknown,max:number) => typeof x === "string" && x.length >= 40 && x.length<=max && /^[A-Za-z0-9_-]+$/.test(x)
export async function studySync(r: Request, db?:D1Database) {
 const origin=r.headers.get("Origin")
 const headers: Record<string,string>={"Cache-Control":"private, no-store","Vary":"Origin","X-Content-Type-Options":"nosniff"}
 // Only a local HTML file needs cross-origin support. Always require a capability.
 if (origin==="null") headers["Access-Control-Allow-Origin"]="null"
 const reply=(o:object,status=200)=>Response.json(o,{status,headers})
 const fail=(status:number)=>reply({ok:false},status)
 if (r.method!=="POST") return fail(405)
 if(!db) return fail(503)
 if (Number(r.headers.get("Content-Length"))>1350000) return fail(413)
 let p
 try {
   const raw=await r.text()
   if(raw.length>1350000)return fail(413)
   p=JSON.parse(raw)
 }catch{return fail(400)}
 if(!p || !tokenOK(p.token))return fail(400)
 const id=await hex(p.token)
 const now=Date.now()
 try{
   if(p.op==="claim"){
     // D1 executes the read and invalidation in one transaction.
     const results=await db.batch([
       db.prepare("SELECT envelope FROM study_sync WHERE invitation = ? AND expires > ?").bind(id,now),
       db.prepare("UPDATE study_sync SET invitation=NULL, envelope=NULL, expires=NULL WHERE invitation=?").bind(id)
     ])
     const item=results[0].results[0]
     return item ? reply({envelope:item.envelope}) : fail(404)
   }
   if(p.op==="invite"){
     if(!tokenOK(p.invitation)||!boxOK(p.envelope,256))return fail(400)
     const expires=now+600000
     const q=await db.prepare("UPDATE study_sync SET invitation=?, envelope=?, expires=? WHERE id=?").bind(await hex(p.invitation),p.envelope,expires,id).run()
     return q.meta.changes===1?reply({expires}):fail(404)
   }
   if(p.op==="pull"){
     const rec=await db.prepare("SELECT revision, CASE WHEN revision = ? THEN NULL ELSE sealed END AS sealed FROM study_sync WHERE id=?").bind(Number.isSafeInteger(p.revision)?p.revision:0,id).first()
     return rec?reply(rec):fail(404)
   }
   if(p.op==="push"){
     if(!boxOK(p.sealed,1340000)||!Number.isSafeInteger(p.revision)||p.revision<0)return fail(400)
     const result=await (p.revision===0?
       db.prepare("INSERT OR IGNORE INTO study_sync (id,revision,sealed) VALUES(?,1,?)").bind(id,p.sealed):
       db.prepare("UPDATE study_sync SET revision=revision+1, sealed=? WHERE id=? AND revision=?").bind(p.sealed,id,p.revision)).run()
     return result.meta.changes===1 ?reply({revision:p.revision+1}):fail(409)
   }
   return fail(400)
 }catch{return fail(503)}
}