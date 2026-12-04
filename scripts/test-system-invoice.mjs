import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { webcrypto,createHmac } from 'node:crypto';
import vm from 'node:vm';
const sql=new DatabaseSync(':memory:');sql.exec(await readFile('drizzle-acailandia/0016_system_invoices.sql','utf8'));
class Statement{constructor(query){this.query=query;this.args=[]}bind(...args){this.args=args;return this}async first(){return sql.prepare(this.query).get(...this.args)||null}async all(){return {results:sql.prepare(this.query).all(...this.args)}}async run(){return {meta:{changes:Number(sql.prepare(this.query).run(...this.args).changes)}}}}
const DB={prepare:q=>new Statement(q)};let calls=0,paid=false,payload;
const fakeFetch=async(url,options)=>{calls++;payload=JSON.parse(options.body);return new Response(JSON.stringify(url.endsWith('/links')?{url:'https://checkout.infinitepay.io/teste'}:{success:true,paid,amount:20000,paid_amount:20500}),{status:200})};
let source=await readFile('src/worker-template.js','utf8');source=source.replaceAll('__APP_HTML__','""').replaceAll('__APP_CSS__','""').replaceAll('__APP_JS__','""').replaceAll('__APP_MEDIA__','{}').replaceAll('await seed(env.DB);','').replace('export default {','globalThis.worker = {');
const context={console,crypto:webcrypto,TextEncoder,TextDecoder,URL,Request,Response,Headers,Intl,Date,fetch:fakeFetch,setTimeout,clearTimeout};vm.runInNewContext(source,context);
assert.deepEqual(JSON.parse(JSON.stringify(context.systemInvoicePeriod(new Date('2027-01-01T02:30:00Z')))),{reference:'2026-11',available_on:'2026-12-01',due_on:'2026-12-05'});
assert.deepEqual(JSON.parse(JSON.stringify(context.systemInvoicePeriod(new Date('2027-01-01T03:00:00Z')))),{reference:'2026-12',available_on:'2027-01-01',due_on:'2027-01-05'});
const secret='test-secret',expires=String(Date.now()+60000),cookie=`loja_admin=${expires}.${createHmac('sha256',secret).update(expires).digest('hex')}`,env={DB,SESSION_SECRET:secret,INFINITEPAY_API_KEY:'test-only'};
async function request(path,method='GET',body,auth=true){const headers={'content-type':'application/json'};if(auth)headers.cookie=cookie;const r=await context.worker.fetch(new Request(`https://test.local${path}`,{method,headers,...(body?{body:JSON.stringify(body)}:{})}),env);return {status:r.status,body:await r.json()}}
assert.equal((await request('/api/admin/system-invoice','GET',null,false)).status,401);
let current=(await request('/api/admin/system-invoice')).body.current;assert.equal(current.amount_cents,20000);
const [a,b]=await Promise.all([request('/api/admin/system-invoice','POST'),request('/api/admin/system-invoice','POST')]);assert([a.status,b.status].includes(200));assert.equal(calls,1);assert.equal(payload.options.assured_installments,0);assert.equal(payload.options.single_payment,true);assert.deepEqual(payload.options.payment_methods_enabled,['credit_card','pix']);
await request('/api/admin/system-invoice','POST');assert.equal(calls,1);
const notice={order_nsu:current.order_nsu,invoice_slug:'slug',transaction_nsu:'txn'};assert.equal((await request('/api/integrations/infinitepay/system-invoice','POST',notice,false)).status,400);assert.equal(sql.prepare('SELECT paid_at FROM system_invoices').get().paid_at,null);
paid=true;assert.equal((await request('/api/integrations/infinitepay/system-invoice','POST',notice,false)).status,200);assert.equal((await request('/api/integrations/infinitepay/system-invoice','POST',notice,false)).status,200);assert.equal(sql.prepare('SELECT count(*) n FROM system_invoices WHERE paid_at IS NOT NULL').get().n,1);
assert.equal((await request('/api/admin/system-invoice')).body.history.length,1);console.log('OK: referência Brasília, autorização, link único, confirmação e webhook repetido');
