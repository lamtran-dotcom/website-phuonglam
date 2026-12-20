// Remembers the last outside place that brought the visitor (Facebook, Google, a tagged link…), so the
// order Worker can show it. prepare_pages_artifact.js puts it inline in the <head> of every published page,
// because the blog and redirect pages load no shared script. A direct visit keeps the earlier source.
const VISIT_SOURCE_SCRIPT = `(function(){try{
var q=new URLSearchParams(location.search),r=document.referrer,host=function(h){return h.replace(/^www\\./,'')};
var from=r?host(new URL(r).hostname):'';if(from===host(location.hostname))from='';
var s=q.get('utm_source')||(q.has('fbclid')?'facebook':q.has('gclid')?'google-ads':from),c=q.get('utm_content')||q.get('utm_campaign')||'';
if(s||c)localStorage.setItem('phuonglam-visit-source',JSON.stringify({source:s,medium:q.get('utm_medium')||'',content:c,landing:location.pathname,at:Date.now()}));
}catch(e){}})();`;

const withVisitSource = (html) => html.replace(/<head\b[^>]*>/i, (tag) => `${tag}<script>${VISIT_SOURCE_SCRIPT}</script>`);

module.exports = { VISIT_SOURCE_SCRIPT, withVisitSource };
