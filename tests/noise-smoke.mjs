import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';
const url = process.env.TEST_URL || 'http://127.0.0.1:4173';
const forbidden = /€\s*(390|590)|(?:390|590)\s*€|Prepara il brief|Salva il brief|noise-project-brief|Heartist|ArtistFlow|Ledger Desk|Beer Rush|Quant FX Lab|drive\.google\.com|docs\.google\.com|I nostri clienti/i;
async function scan(dir) {
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const path = join(dir,entry.name);
    if(entry.isDirectory()) await scan(path);
    else if(/\.(?:html|css|js|json|svg|txt|tsx|ts)$/.test(path)) {
      assert(!forbidden.test(await readFile(path,'utf8')), 'Forbidden content: '+path);
    }
  }
}
await scan('src'); await scan('dist');
const browser=await chromium.launch({headless:true});
try {
  const page=await browser.newPage({reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',error=>errors.push(String(error)));
  await page.goto(url);
  await page.locator('#hero-title').waitFor();
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('.service button').count(),6);
  assert.equal(await page.locator('.method-steps li').count(),5);
  assert.equal(await page.locator('.method-mode').count(),3);
  assert.equal(await page.locator('form').count(),0);
  assert.equal(await page.locator('a[href^="mailto:"]').count(),1);
  const cta=page.getByRole('link',{name:'Scrivimi'});
  assert.equal(await cta.getAttribute('href'),'mailto:alex.brillante.1998@gmail.com?subject=NOISE%20-%20Richiesta%20di%20contatto');
  assert.equal(await page.locator('.contact-address').innerText(),'alex.brillante.1998@gmail.com');
  assert.equal(await page.locator('canvas').count(),0);
  assert.equal(await page.locator('.prism-fallback').count(),1);
  const body=await page.locator('body').innerText();
  assert(!forbidden.test(body));
  assert(!/\b(?:Prezzi|Investimenti|Portfolio)\b/i.test(body));
  for (const width of [320,375,390,640,768,850,1024,1440]) {
    await page.setViewportSize({width,height:900});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'Horizontal overflow at '+width);
    assert(await page.getByRole('link',{name:'Contatti',exact:true}).isVisible());
    assert(await cta.isVisible());
  }
  for(const anchor of ['#home','#services','#method','#about','#contact','#creative','#main']) {
    assert.equal(await page.locator(anchor).count(),1);
  }
  const first=page.locator('#service-control-0'), second=page.locator('#service-control-1');
  assert.equal(await first.getAttribute('aria-expanded'),'true');
  await second.focus(); await page.keyboard.press('Enter');
  assert.equal(await second.getAttribute('aria-expanded'),'true');
  assert.equal(await first.getAttribute('aria-expanded'),'false');
  assert(await page.locator('#service-1').isVisible());
  await page.keyboard.press('Space'); assert.equal(await second.getAttribute('aria-expanded'),'false');
  assert(!(await page.locator('#service-1').isVisible()));
  await page.goto(url+'/#prices');
  await page.waitForURL('**/#method');
  assert.equal(await page.locator('#method-title').evaluate(el=>el===document.activeElement),true);
  assert.equal(errors.length,0,errors.join('\n'));
  await page.close();
  const animated=await browser.newPage({reducedMotion:'no-preference'});
  await animated.goto(url);
  const pause=animated.getByRole('button',{name:'Pausa animazione'});
  // WebGL availability is not assumed in CI. The pause must always select the static fallback.
  await pause.click();
  await animated.locator('.prism-fallback').waitFor();
  assert.equal(await animated.locator('canvas').count(),0);
  assert(await animated.getByRole('button',{name:'Riprendi animazione'}).isVisible());
  await animated.close();
  console.log('PASS: content, mailto, anchors, accordion keyboard, eight viewports, reduced motion and pause');
} finally { await browser.close(); }
