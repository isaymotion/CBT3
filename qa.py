import asyncio, json
from playwright.async_api import async_playwright
B='http://localhost:8765/'
CASES=['dist-a','dist-b','tri-a','tri-b','tri-c','prin-a','ladder-meeting','ladder-bus','ladder-ocd','unsafe-drive','unsafe-street','unsafe-ocd']
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch()
        errs=[]; over=[]
        for (w,h,name) in [(390,844,'phone'),(1024,1366,'ipad'),(1440,900,'desk')]:
            ctx=await br.new_context(viewport={'width':w,'height':h}, service_workers='block')
            pg=await ctx.new_page()
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
            await pg.goto(B); await pg.wait_for_timeout(300)
            routes=['#/','#/pages','#/worksheets','#/guide','#/about','#/whats-new','#/search/takot']+['#/pages/%d'%i for i in range(1,28)]+['#/present/%d'%i for i in (2,5,14,20,26)]+['#/worksheets/'+x for x in ['model','goals','thoughts','distortion','core','ba','exposure','mindful','anger','gains']]+['#/practice','#/practice/teach','#/practice/quiz','#/practice/quiz/review','#/practice/cases','#/practice/sort','#/practice/sort/all','#/practice/compare','#/practice/teach/5','#/practice/teach/14','#/practice/quiz/5','#/practice/quiz/23','#/practice/sort/16','#/practice/sort/20','#/practice/sort/27','#/tools','#/tools/breathe','#/tools/timer','#/tools/sleep','#/tools/planner']+['#/practice/cases/'+x for x in CASES]
            for view in (['patient','therapist'] if name=='phone' else ['therapist']):
                for cl in (['both','tl','en'] if name=='phone' else ['both']):
                    await pg.evaluate("([v,c])=>{localStorage.setItem('csg:v1:pview',JSON.stringify(v));localStorage.setItem('csg:v1:clang',JSON.stringify(c))}",[view,cl])
                    for r in routes:
                        await pg.goto(B+r); await pg.wait_for_timeout(40)
                        o=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth")
                        if o>1: over.append((name,view,cl,r,o))
                        t=await pg.evaluate("document.getElementById('main').innerText.length")
                        if t<80: errs.append('short '+r)
            await pg.evaluate("localStorage.setItem('csg:v1:clang',JSON.stringify('both'))")
            for r,f in [('#/practice','practice'),('#/practice/compare','compare'),('#/practice/teach','teachlist'),('#/','home'),('#/pages','pages'),('#/pages/2','p2'),('#/pages/5','p5'),('#/present/20','present'),('#/worksheets/ba','ba'),('#/worksheets/exposure','exp'),('#/tools/breathe','breathe'),('#/guide','guide')]:
                await pg.goto(B+r); await pg.wait_for_timeout(250)
                await pg.screenshot(path='%s-%s.png'%(name,f), full_page=(f in('p2','p5','ba','compare','guide')))

            # ----- Practice (1.1.0) -----
            async def shot(f, full=False): await pg.screenshot(path='%s-%s.png'%(name,f), full_page=full)
            await pg.evaluate("localStorage.setItem('csg:v1:pview',JSON.stringify('therapist'))")
            await pg.goto(B+'#/pages/7'); await pg.wait_for_timeout(80)
            print(name,'p7 example rows:', await pg.locator('.ex__rows > div').count(), 'practice links:', await pg.locator('.pg__practice a').count())
            await shot('p7', True)
            # quiz for page 5: answer everything, wrong answers return once
            await pg.goto(B+'#/practice/quiz/5'); await pg.wait_for_timeout(80); n=0
            while await pg.locator('.endcard').count()==0 and n<12:
                await pg.locator('[data-act="q-pick"]').first.click(); await pg.wait_for_timeout(30)
                if n==0: await shot('quiz-answered', True)
                await pg.locator('[data-act="q-rate"]').last.click(); await pg.wait_for_timeout(30); n+=1
            print(name,'quiz5 steps',n,'|', (await pg.locator('.endcard').inner_text()).replace('\n',' / ')[:70], '| srs keys', await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('csg:v1:srs')||'{}')).length"))
            await pg.goto(B+'#/practice/quiz'); await pg.wait_for_timeout(80); print(name,'quiz home:', (await pg.locator('.qz__meta').inner_text()))
            await shot('quizhome')
            # classify case
            await pg.goto(B+'#/practice/cases/dist-a'); await pg.wait_for_timeout(80); n=0
            while await pg.locator('.endcard').count()==0 and n<12:
                await pg.locator('[data-act="c-pick"]').nth(n%10).click(); await pg.wait_for_timeout(30)
                if n==1: await shot('dist-answered', True)
                await pg.locator('[data-act="c-next"]').click(); await pg.wait_for_timeout(30); n+=1
            print(name,'dist-a cards',n,'| best', await pg.evaluate("JSON.parse(localStorage.getItem('csg:v1:pr')||'{}')['dist-a']"))
            await pg.locator('[data-act="p-restart"]').click(); await pg.wait_for_timeout(50); print(name,'restart ok:', await pg.locator('[data-act="c-pick"]').count()==10)
            # triangle + sorter render
            await pg.goto(B+'#/practice/cases/tri-a'); await pg.wait_for_timeout(80); await pg.locator('[data-act="c-pick"]').first.click(); await pg.wait_for_timeout(40); await shot('tri-answered', True)
            await pg.goto(B+'#/practice/sort/20'); await pg.wait_for_timeout(80); await pg.locator('[data-act="c-pick"]').nth(1).click(); await pg.wait_for_timeout(40); await shot('sort-answered', True)
            # ladder: bubble-sort with the buttons, then check
            await pg.goto(B+'#/practice/cases/ladder-bus'); await pg.wait_for_timeout(80); await shot('ladder-start', True)
            want = await pg.evaluate("window.CBT_VIGNETTES.find(v=>v.id==='ladder-bus').steps.map(s=>s.x[0])")
            for _ in range(30):
                cur = await pg.evaluate("[...document.querySelectorAll('.ord__t .bi__a')].map(e=>e.textContent)")
                idx=[want.index(c) for c in cur]
                sw=[i for i in range(len(idx)-1) if idx[i]>idx[i+1]]
                if not sw: break
                await pg.locator('[data-act="o-move"][data-i="%d"][data-d="1"]'%sw[0]).click(); await pg.wait_for_timeout(25)
            await pg.locator('[data-act="x-check"]').click(); await pg.wait_for_timeout(50)
            print(name,'ladder:', await pg.locator('.verdict').inner_text()); await shot('ladder-checked', True)
            # unsafe items
            await pg.goto(B+'#/practice/cases/unsafe-drive'); await pg.wait_for_timeout(80)
            bad = await pg.evaluate("window.CBT_VIGNETTES.find(v=>v.id==='unsafe-drive').items.map(s=>!!s.bad)")
            for i,b in enumerate(bad):
                if b: await pg.locator('input[name="flag"][data-i="%d"]'%i).check()
            await pg.locator('[data-act="x-check"]').click(); await pg.wait_for_timeout(50)
            print(name,'unsafe:', await pg.locator('.verdict').inner_text()); await shot('flag-checked', True)
            # teach-back: type, reveal, rate, reload
            await pg.goto(B+'#/practice/teach/5'); await pg.wait_for_timeout(80)
            await pg.fill('#tb-text','My explanation'); await pg.locator('[data-act="tb-reveal"]').click(); await pg.wait_for_timeout(50)
            await pg.locator('input[name="tbrate"][value="3"]').check(force=True); await pg.wait_for_timeout(50); await shot('teach-open', True)
            await pg.reload(); await pg.wait_for_timeout(120)
            print(name,'teach persist:', await pg.input_value('#tb-text'), '|', await pg.evaluate("JSON.parse(localStorage.getItem('csg:v1:tb'))['5'].r"))
            # compare filter
            await pg.goto(B+'#/practice/compare'); await pg.wait_for_timeout(80); a=await pg.locator('.cmp .grp').count()
            await pg.locator('input[name="cmpmode"][value="think"]').check(force=True); await pg.wait_for_timeout(60)
            print(name,'compare groups', a, '->', await pg.locator('.cmp .grp').count())
            # tab bar highlight + search
            await pg.goto(B+'#/practice/cases'); await pg.wait_for_timeout(60); await shot('cases')
            print(name,'tab active:', await pg.evaluate("(document.querySelector('.tabbar .is-active')||{}).getAttribute ? document.querySelector('.tabbar .is-active').getAttribute('data-tab') : null"))
            await pg.goto(B+'#/search/ladder'); await pg.wait_for_timeout(60); print(name,'search ladder results:', await pg.locator('.result').count())
            o=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth"); print(name,'overflow after practice:',o)
            await pg.evaluate("['srs','tb','pr'].forEach(k=>localStorage.removeItem('csg:v1:'+k))")
            # ----- Tools and scripts (1.2.0) -----
            await pg.evaluate("localStorage.setItem('csg:v1:pview',JSON.stringify('therapist'))")
            n_scripts=0
            for i in range(1,28):
                await pg.goto(B+'#/pages/%d'%i); await pg.wait_for_timeout(30); n_scripts+=await pg.locator('.script').count()
            await pg.goto(B+'#/pages/19'); await pg.wait_for_timeout(60)
            print(name,'pages with a script:',n_scripts,'| p19 tool links:', await pg.locator('.pg__tools a').count(), '| present 22 tool links:', end=' ')
            await shot('p19-script', True)
            await pg.goto(B+'#/present/22'); await pg.wait_for_timeout(60); print(await pg.locator('.present__bar a[href^="#/tools/"]').count())
            await pg.goto(B+'#/tools'); await pg.wait_for_timeout(80); await shot('tools')
            # breathing pacer: in for 4 then out
            await pg.goto(B+'#/tools/breathe'); await pg.wait_for_timeout(80)
            await pg.locator('[data-act="br-toggle"]').click(); await pg.wait_for_timeout(1500)
            a=(await pg.locator('#pacer-phase').inner_text()).replace('\n',' / '); ca=await pg.locator('#pacer-dot').get_attribute('class'); await shot('breathe-in')
            await pg.wait_for_timeout(3200)
            b=(await pg.locator('#pacer-phase').inner_text()).replace('\n',' / '); cb=await pg.locator('#pacer-dot').get_attribute('class')
            await pg.locator('[data-act="br-toggle"]').click(); await pg.wait_for_timeout(60)
            print(name,'pacer:',a,'|',ca,'->',b,'|',cb,'| after stop:',(await pg.locator('#br-btn').inner_text()))
            # meditation timer: start, pause, resume, jump the clock to the end
            await pg.goto(B+'#/tools/timer'); await pg.wait_for_timeout(80)
            await pg.evaluate("(()=>{window.__off=0;const D=Date.now.bind(Date);Date.now=()=>D()+window.__off})()")
            await pg.locator('[data-act="md-toggle"]').click(); await pg.wait_for_timeout(1300); c1=await pg.locator('#md-clock').inner_text()
            await pg.locator('[data-act="md-toggle"]').click(); await pg.wait_for_timeout(700); c2=await pg.locator('#md-clock').inner_text(); st=await pg.locator('#md-status').inner_text()
            await pg.locator('[data-act="md-toggle"]').click(); await pg.evaluate("window.__off=181000"); await pg.wait_for_timeout(500)
            print(name,'timer:',c1,'| paused',c2,st,'| end',await pg.locator('#md-clock').inner_text(),'| log',await pg.evaluate("localStorage.getItem('csg:v1:med')"))
            await shot('timer-done', True)
            # sleep diary: 22:30 to 06:30 in bed, 30 + 30 minutes awake, woke 06:00 -> 8 h in bed, 6 h 30 asleep, 81%
            await pg.goto(B+'#/tools/sleep'); await pg.wait_for_timeout(80)
            await pg.locator('[data-act="sd-add"]').click(); need=await pg.locator('#sd-msg').inner_text()
            await pg.fill('#sd-b','22:30'); await pg.fill('#sd-l','30'); await pg.fill('#sd-w','30'); await pg.fill('#sd-k','07:00'); await pg.fill('#sd-o','06:30')
            await pg.locator('[data-act="sd-add"]').click(); bad=await pg.locator('#sd-msg').inner_text()
            await pg.fill('#sd-k','06:00'); await pg.select_option('#sd-q','4'); await pg.locator('[data-act="sd-add"]').click(); await pg.wait_for_timeout(80)
            await pg.reload(); await pg.wait_for_timeout(150)
            print(name,'sleep: need=',need[:22],'| bad=',bad[:22],'| rows',await pg.locator('.sd__table tbody tr').count(),'|',await pg.locator('#sd-avg-tib').inner_text(),'|',await pg.locator('#sd-avg-tst').inner_text(),'|',await pg.locator('#sd-avg-eff').inner_text())
            await shot('sleep', True)
            await pg.locator('[data-act="sd-del"]').first.click(); await pg.wait_for_timeout(60); print(name,'sleep rows after remove:',await pg.locator('.sd__table tbody tr').count(), await pg.evaluate("localStorage.getItem('csg:v1:sleep')"))
            # session planner
            await pg.goto(B+'#/tools/planner'); await pg.wait_for_timeout(80)
            for v in ('19','2'):
                await pg.locator('input[name="pl-page"][value="%s"]'%v).check(force=True); await pg.wait_for_timeout(50)
            await pg.fill('#pl-n','3'); await pg.fill('#pl-hw','Breathing practice twice a day')
            first=await pg.locator('#pl-start').get_attribute('href')
            links=await pg.evaluate("[...document.querySelectorAll('.plan__links a')].map(a=>a.getAttribute('href'))")
            await pg.locator('input[name="pl-done"][value="2"]').check(force=True); await pg.wait_for_timeout(60)
            await pg.reload(); await pg.wait_for_timeout(150)
            print(name,'planner: rows',await pg.locator('.plan li').count(),'| start',first,'->',await pg.locator('#pl-start').get_attribute('href'),'| hw',await pg.input_value('#pl-hw'),'| n',await pg.input_value('#pl-n'))
            print(name,'planner links:',links)
            await shot('planner', True)
            await pg.goto(B+'#/search/paghinga'); await pg.wait_for_timeout(60); print(name,'search paghinga results:', await pg.locator('.result').count())
            o=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth"); print(name,'overflow after tools:',o)
            await pg.evaluate("['med','sleep','plan','brmin','mdmin','bell'].forEach(k=>localStorage.removeItem('csg:v1:'+k))")
            if name=='phone':
                # worksheet save + sort + reveal
                await pg.goto(B+'#/worksheets/exposure')
                await pg.fill('[name="ladder.0.act"]','C'); await pg.fill('[name="ladder.0.diff"]','9')
                await pg.fill('[name="ladder.1.act"]','A'); await pg.fill('[name="ladder.1.diff"]','2')
                await pg.click('[data-act="ws-sort"]'); await pg.wait_for_timeout(100)
                print('sorted first:', await pg.input_value('[name="ladder.0.act"]'))
                await pg.reload(); print('persist:', await pg.input_value('[name="ladder.1.act"]'))
                await pg.evaluate("localStorage.setItem('csg:v1:pview',JSON.stringify('patient'))")
                await pg.goto(B+'#/pages/5'); await pg.click('[data-act="toggle-all"]')
                print('open details:', await pg.evaluate("document.querySelectorAll('details[open]').length"))
                await pg.goto(B+'#/present/5'); print('presenting topbar hidden:', await pg.evaluate("getComputedStyle(document.querySelector('.topbar')).display"))
                await pg.goto(B+'#/pages/5'); print('topbar back:', await pg.evaluate("getComputedStyle(document.querySelector('.topbar')).display"))
                await pg.emulate_media(media='print'); await pg.goto(B+'#/worksheets/exposure'); await pg.screenshot(path='print.png', full_page=True); await pg.emulate_media(media='screen')
            await ctx.close()
        print('errors', errs[:10]); print('overflow', over[:15], len(over))
        await br.close()
asyncio.run(main())
