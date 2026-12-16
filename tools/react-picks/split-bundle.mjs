// Split one classic script into ordered chunks that the preview runtime rejoins with '\n;\n'.
// Cut points are ends of statements (found by acorn) that end with ';'. A ';' inserted between
// statements inside parentheses would break for(;;), so only statement ends are used; inserting an
// extra ';' there is an empty statement and the concatenation parses like the original.
export function statementEnds(src,acorn){
 const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script'});const ends=[];
 (function walk(n){if(!n||typeof n!=='object')return;if(Array.isArray(n)){for(const c of n)walk(c);return}
  if(typeof n.type==='string'&&/(?:Statement|Declaration)$/.test(n.type)&&src[n.end-1]===';')ends.push(n.end);
  for(const k in n){if(k==='type'||k==='start'||k==='end')continue;walk(n[k])}})(ast);
 return [...new Set(ends)].sort((a,b)=>a-b);
}
export function splitBundle(src,maxBytes,acorn){
 const bytes=s=>Buffer.byteLength(s);
 if(bytes(src)<maxBytes)return [src];
 const cuts=statementEnds(src,acorn);const parts=[];let start=0;
 while(bytes(src.slice(start))>=maxBytes){
  let pick=-1;for(const c of cuts){if(c<=start)continue;if(bytes(src.slice(start,c))<maxBytes)pick=c;else break}
  if(pick<0)throw Error('no safe split point within '+maxBytes+' bytes');
  parts.push(src.slice(start,pick));start=pick;
 }
 parts.push(src.slice(start));return parts;
}
