var f=require("fs"),p=require("path"),h=require("os").homedir()
var ef=p.join(h,".claude","state","last-session-exit.json")
if(!f.existsSync(ef))process.exit(0)
var a={loop_detected:{s:"warn",t:["Search before retry","Read source not guess","Try new approach"]},repeated_failure:{s:"warn",t:["Check if repeated cmd","Verify paths/env","Investigate before fix"]},stalled:{s:"info",t:["Use last checkpoint","Review last 5 calls"]},timeout:{s:"info",t:["Split subtasks","Prioritize remaining"]}}
try{var x=JSON.parse(f.readFileSync(ef,"utf8"));if(!x.r||!a[x.r])process.exit(0);process.stdout.write(JSON.stringify({o:{se:a[x.r].s,re:x.r,st:a[x.r].t,ls:x.sid}},null,2))}catch(e){}
