import asyncio, subprocess, re
from playwright.async_api import async_playwright
B='http://localhost:8765/'
P='csg:v1:'
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(); errs=[]; bad=[]
        ctx=await br.new_context(viewport={'width':390,'height':844}, service_workers='block')
        await ctx.add_init_script("window.__wl=0;Object.defineProperty(navigator,'wakeLock',{value:{request:()=>{window.__wl++;return Promise.resolve({release(){window.__wl--}})}}})")
        pg=await ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto(B)
        async def st(k,v): await pg.evaluate("([k,v])=>localStorage.setItem(k,JSON.stringify(v))",[P+k,v])
        # take-home: present for all pages, one language, no overflow, exactly one printed page on A4 and Letter
        for L in ('en','tl'):
            await st('hlang',L)
            for n in range(1,28):
                await pg.goto(B+'#/pages/%d/takehome'%n); await pg.reload(); await pg.wait_for_timeout(60)
                if await pg.locator('.th__try p').count()!=1: bad.append(('notry',n,L))
                if await pg.evaluate("document.documentElement.scrollWidth-innerWidth")>1: bad.append(('overflow',n,L))
                for fmt in ('A4','Letter'):
                    await pg.pdf(path='t.pdf',format=fmt,prefer_css_page_size=False)
                    c=int(re.search(r'Pages:\s+(\d+)',subprocess.run(['pdfinfo','t.pdf'],capture_output=True,text=True).stdout)[1])
                    if c!=1: bad.append(('pages',n,L,fmt,c))
                    if fmt=='A4' and n in (3,10,26): subprocess.run(['cp','t.pdf','th-%d-%s.pdf'%(n,L)])
        print('takehome problems',bad)
        await pg.goto(B+'#/pages/4/takehome'); await pg.locator('.seg label',has_text='English').click(); print('hlang stored', await pg.evaluate("localStorage.getItem('csg:v1:hlang')"), await pg.locator('.th__sheet h1').inner_text())
        await pg.screenshot(path='th-phone.png')
        # present a worked example
        for n in range(1,28):
            await pg.goto(B+'#/present/%d/example'%n); await pg.wait_for_timeout(40)
            a=await pg.evaluate("[document.querySelectorAll('.present__body details').length, document.querySelectorAll('.present__body details[open]').length, document.documentElement.scrollWidth-innerWidth, /Note for the therapist/.test(document.body.innerText), document.querySelectorAll('.gl').length]")
            if a[0]<3 or a[1] or a[2]>1 or a[3] or a[4]: bad.append(('ex',n,a))
        print('example problems',[x for x in bad if x[0]=='ex'])
        await pg.goto(B+'#/present/4/example'); await pg.wait_for_timeout(60); await pg.locator('.present__body summary').first.click(); await pg.screenshot(path='ex-phone.png')
        print('example exit', await pg.locator('.present__bar a').first.get_attribute('href'), '| back', await pg.locator('a[href="#/present/4"]').count(), '| next', await pg.locator('.pgnav a').last.get_attribute('href'), '| shell hidden', await pg.evaluate("getComputedStyle(document.querySelector('.topbar')).display"))
        await pg.goto(B+'#/present/4/zzz'); await pg.wait_for_timeout(40); print('bad route:', (await pg.locator('#main').inner_text())[:40].replace(chr(10),' '), '| shell', await pg.evaluate("getComputedStyle(document.querySelector('.topbar')).display"))
        # wake lock: held in Present, regained after background, released on leaving
        await pg.goto(B+'#/present/4'); await pg.wait_for_timeout(60); w=[await pg.evaluate('__wl')]
        await pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); await pg.wait_for_timeout(30); w.append(await pg.evaluate('__wl'))
        await pg.goto(B+'#/pages'); await pg.wait_for_timeout(60); w.append(await pg.evaluate('__wl')); 
        await pg.goto(B+'#/present/4'); await pg.goto(B+'#/pages'); await pg.wait_for_timeout(60); w.append(await pg.evaluate('__wl')); print('wake locks (1,1,0,0):',w)
        # therapist view button, pop-up above the tab bar
        await st('pview','therapist'); await pg.goto(B+'#/pages/21'); await pg.reload(); await pg.wait_for_timeout(100)
        print('example button', await pg.locator('.ex a[href="#/present/21/example"]').count(), '| takehome button', await pg.locator('a[href="#/pages/21/takehome"]').count())
        await pg.locator('.gl').first.click(); await pg.wait_for_timeout(300)
        print('popup above tab bar', await pg.evaluate("(()=>{const a=document.querySelector('.glpop').getBoundingClientRect(),b=document.querySelector('.tabbar').getBoundingClientRect();return [Math.round(a.bottom),Math.round(b.top),document.body.classList.contains('tabbar-hidden')]})()"))
        await pg.screenshot(path='pop-phone.png')
        # printing the diary and the plan
        await st('sleep',[{'d':'2026-12-%02d'%(20-i),'b':'22:30','l':30,'w':20,'k':'05:50','o':'06:30','q':3} for i in range(14)]); await st('plan',{'n':3,'pages':[4,7,26],'done':[4],'hw':'Sleep diary every morning'})
        for r in ('sleep','planner'):
            await pg.goto(B+'#/tools/'+r); await pg.reload(); await pg.wait_for_timeout(100); await pg.pdf(path=r+'.pdf',format='A4')
            print(r,'print pages',re.search(r'Pages:\s+(\d+)',subprocess.run(['pdfinfo',r+'.pdf'],capture_output=True,text=True).stdout)[1])
        print('1.5.0 errors',errs,'problems',len(bad)); await br.close()
asyncio.run(main())
