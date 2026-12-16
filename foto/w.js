const _f=self.fetch.bind(self);
self.fetch=async(u,o)=>{const s=String(u&&u.url||u);if(/rus\.traineddata/.test(s)){const t=await (await _f(s.replace(/rus\.traineddata(\.gz)?$/,'rus.b64.txt'))).text();const b=Uint8Array.from(atob(t.trim()),c=>c.charCodeAt(0));return new Response(b)}return _f(u,o)};
importScripts('worker.min.js');
