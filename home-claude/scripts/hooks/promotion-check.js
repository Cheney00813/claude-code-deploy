var fs=require('fs'),path=require('path'),HOME=process.env.HOME||process.env.USERPROFILE;
var LF=path.join(HOME,'.claude','learnings','LEARNINGS.md');
var SF=path.join(HOME,'.claude','state','promotion-staging.md');
function now(){return new Date().toISOString()}
function parseFM(c){var e=[],b=c.split(/^---$/m);for(var i=1;i<b.length;i+=2){if(i+1>=b.length)break;var ls=b[i].trim().split('\n'),bd=(b[i+1]||'').trim(),o={};ls.forEach(function(l){var m=l.match(/^(\w+):\s*(.+)$/);if(!m)return;var v=m[2].trim();if(v.startsWith('['))v=v.slice(1,-1).split(',').map(function(s){return s.trim().replace(/["']/g,'')});o[m[1]]=v});if(o.id)e.push(Object.assign({},o,{body:bd}))}return e}
if(!fs.existsSync(LF))process.exit(0);
var es=parseFM(fs.readFileSync(LF,'utf8')),pr=[];
es.forEach(function(e){if(e.status!=='accepted')return;var r=parseInt(e.recurrence_count,10)||0,c=parseFloat(e.confidence)||0;if(r>=3&&c>=0.8)pr.push({id:e.id,area:e.area,recur:r,target:'CLAUDE.md'});if(r>=5&&c>=0.8&&e.last_seen&&(Date.now()-new Date(e.last_seen))/86400000>=60)pr.push({id:e.id,target:'learned-skill'})});
if(pr.length){var s='# Promotion Staging\n'+now()+'\n\n';pr.forEach(function(x){s+='- '+x.id+' -> '+x.target+'\n'});fs.mkdirSync(path.dirname(SF),{recursive:true});fs.writeFileSync(SF,s,'utf8')}
