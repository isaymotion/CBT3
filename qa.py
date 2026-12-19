import asyncio, json
from playwright.async_api import async_playwright
B='http://localhost:8765/'
CASES=['dist-a','dist-b','tri-a','tri-b','tri-c','prin-a','ladder-meeting','ladder-bus','ladder-ocd','unsafe-drive','unsafe-street','unsafe-ocd','worry-ctrl','fear-two','ocd-cycle','ptsd-match','anger-map','sleep-plan']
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
            routes=['#/','#/pages','#/worksheets','#/guide','#/about','#/whats-new','#/search/takot']+['#/pages/%d'%i for i in range(1,28)]+['#/present/%d'%i for i in (2,5,14,20,26)]+['#/worksheets/'+x for x in ['model','goals','thoughts','distortion','core','ba','exposure','mindful','anger','gains']]+['#/practice','#/practice/teach','#/practice/quiz','#/practice/quiz/review','#/practice/cases','#/practice/sort','#/practice/sort/all','#/practice/compare','#/practice/teach/5','#/practice/teach/14','#/practice/quiz/5','#/practice/quiz/23','#/practice/sort/16','#/practice/sort/20','#/practice/sort/27','#/tools','#/tools/breathe','#/tools/timer','#/tools/sleep','#/tools/planner','#/glossary','#/glossary/observer','#/practice/cards','#/practice/cards/review','#/practice/cards/think','#/practice/cards/s2','#/tools/breathe/full','#/tools/timer/full','#/tools/breathe/full/22']+['#/practice/cases/'+x for x in CASES]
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
            await pg.locator('[data-act="md-toggle"]').click(); await pg.wait_for_timeout(1800); c2=await pg.locator('#md-clock').inner_text(); st=await pg.locator('#md-status').inner_text()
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
            # ----- Glossary, tap-to-define, flashcards, section list, new sets (1.3.0) -----
            await pg.evaluate("['fc','pr','secNav'].forEach(k=>localStorage.removeItem('csg:v1:'+k));localStorage.setItem('csg:v1:pview',JSON.stringify('therapist'))")
            await pg.goto(B+'#/glossary'); await pg.wait_for_timeout(120)
            total=await pg.locator('.gls__list > details').count()
            await pg.fill('#gl-q','sakuna'); await pg.wait_for_timeout(60)
            vis=await pg.evaluate("[...document.querySelectorAll('.gls__list > details')].filter(d=>!d.hidden).length")
            await pg.fill('#gl-q','zzzz'); await pg.wait_for_timeout(60); none=await pg.evaluate("!document.getElementById('gl-none').hidden")
            await pg.fill('#gl-q',''); await pg.locator('[data-glsec="think"]').click(); await pg.wait_for_timeout(80)
            think=await pg.locator('.gls__list > details').count()
            print(name,'glossary: terms',total,'| sakuna',vis,'| none msg',none,'| think filter',think,'| count text',await pg.locator('#gl-n').inner_text())
            await shot('glossary')
            await pg.goto(B+'#/glossary/observer'); await pg.wait_for_timeout(200)
            print(name,'glossary deep link: open',await pg.evaluate("document.getElementById('gl-observer').open"),'| in view',await pg.evaluate("(()=>{const r=document.getElementById('gl-observer').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight})()"),'| filter reset',await pg.locator('[data-glsec=\"\"]').get_attribute('aria-pressed'))
            await pg.goto(B+'#/search/catastrophizing'); await pg.wait_for_timeout(80)
            print(name,'search glossary hit:',await pg.locator('.result a[href=\"#/glossary/cat\"]').count())
            # tap-to-define: page 21 names three distortions taught on page 5; page 5 itself links none of its own terms
            await pg.goto(B+'#/pages/21'); await pg.wait_for_timeout(120)
            ids=await pg.evaluate("[...new Set([...document.querySelectorAll('.gl')].map(b=>b.dataset.gl))]")
            await pg.evaluate("document.querySelectorAll('.pg__body details').forEach(d=>d.open=true)")
            b=pg.locator('.gl[data-gl=\"mind\"]').first; await b.scroll_into_view_if_needed(); await b.click(); await pg.wait_for_timeout(80)
            popt=await pg.locator('#glpop .glpop__t').inner_text(); shown=await pg.evaluate("!document.getElementById('glpop').hidden")
            box=await pg.evaluate("(()=>{const r=document.getElementById('glpop').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight})()")
            await shot('define')
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(50)
            closed=await pg.evaluate("document.getElementById('glpop').hidden"); back=await pg.evaluate("document.activeElement.className")
            print(name,'define p21 ids:',sorted(ids),'| pop',shown,popt.replace('\n',' / ')[:40],'| on screen',box,'| esc closes',closed,'| focus back',back)
            await pg.goto(B+'#/pages/5'); await pg.wait_for_timeout(80); own=await pg.evaluate("[...document.querySelectorAll('.gl')].map(b=>b.dataset.gl)")
            await pg.goto(B+'#/present/21'); await pg.wait_for_timeout(80); pres=await pg.locator('.gl').count()
            await pg.goto(B+'#/practice/teach/21'); await pg.wait_for_timeout(80); teach=await pg.locator('.gl').count()
            print(name,'define: on p5',own,'| in present',pres,'| in teach-back',teach)
            # section list: beside the text on wide landscape, drop-down bar elsewhere
            await pg.goto(B+'#/pages/20'); await pg.wait_for_timeout(200)
            side=await pg.evaluate("getComputedStyle(document.querySelector('.jumpnav--side')).display"); bar=await pg.evaluate("getComputedStyle(document.querySelector('.jump')).display")
            nsec=await pg.locator('.readgrid .sec').count(); nlink=await pg.locator('.jumpnav--side a').count()
            if bar!='none':
                await pg.locator('.jump summary').click(); await pg.wait_for_timeout(60); await shot('jump-open')
                await pg.locator('.jump .jumpnav a[data-sec=\"notes\"]').click(); await pg.wait_for_timeout(1800)
            else:
                await pg.locator('.jumpnav--side a[data-sec=\"notes\"]').click(); await pg.wait_for_timeout(1800)
            top=await pg.evaluate("Math.round(document.getElementById('sec-notes').getBoundingClientRect().top)"); hh=await pg.evaluate("document.querySelector('.topbar').offsetHeight")
            cur=await pg.evaluate("(document.querySelector('.jumpnav a.is-current')||{}).dataset?document.querySelector('.jumpnav a.is-current').dataset.sec:''")
            col=await pg.evaluate("Math.round(document.querySelector('.readcol').getBoundingClientRect().width)")
            print(name,'section list: side',side,'| bar',bar,'| sections',nsec,'links',nlink,'| notes top',top,'header',hh,'| current',cur,'| text column',col,'| jump closed',await pg.evaluate("!document.querySelector('.jump details').open"))
            await shot('sections')
            if bar!='none':
                await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(150)
                for y in (200,420,640,860): await pg.mouse.wheel(0,220); await pg.wait_for_timeout(120)
                hid=await pg.evaluate("document.body.classList.contains('tabbar-hidden') && document.querySelector('.jump').getBoundingClientRect().bottom<=document.querySelector('.topbar').getBoundingClientRect().bottom+1")
                await pg.mouse.wheel(0,-120); await pg.wait_for_timeout(350)
                print(name,'jump bar hides on scroll down:',hid,'| back on scroll up:',await pg.evaluate("document.querySelector('.jump').getBoundingClientRect().top>=document.querySelector('.topbar').getBoundingClientRect().bottom-1"))
            await pg.evaluate("localStorage.setItem('csg:v1:pview',JSON.stringify('patient'))"); await pg.reload(); await pg.wait_for_timeout(150)
            print(name,'patient view has no section list:',await pg.locator('.jump').count()==0 and await pg.locator('.jumpnav').count()==0)
            await pg.evaluate("localStorage.setItem('csg:v1:pview',JSON.stringify('therapist'))")
            # flashcards: Think deck to the end; one card rated Again returns once
            await pg.goto(B+'#/practice/cards/think'); await pg.wait_for_timeout(100); n=0; first=True
            while await pg.locator('.endcard').count()==0 and n<40:
                await pg.locator('[data-act="f-flip"]').click(); await pg.wait_for_timeout(25)
                if n==0: await shot('card-back')
                await pg.locator('[data-act="f-rate"][data-g="%s"]'%('1' if first else '3')).click(); await pg.wait_for_timeout(25); first=False; n+=1
            fc=json.loads(await pg.evaluate("localStorage.getItem('csg:v1:fc')"))
            print(name,'flashcards: turns',n,'| end',(await pg.locator('.endcard__n').inner_text()),'| stored',len(fc),'| due today',sum(1 for v in fc.values() if v['i']==0))
            await pg.goto(B+'#/practice/cards'); await pg.wait_for_timeout(80); print(name,'cards home:',(await pg.locator('.qz__meta').inner_text()),'|',(await pg.locator('.prow .chip').nth(1).inner_text()))
            await shot('cards')
            await pg.goto(B+'#/practice/cards/review'); await pg.wait_for_timeout(80); print(name,'cards review deck:',(await pg.locator('.q-card__k').inner_text())[:12])
            # new sets: sleep plan (flag, 8 items, 4 do not belong) and worry (classify)
            await pg.goto(B+'#/practice/cases'); await pg.wait_for_timeout(80); print(name,'case sets listed:',await pg.locator('.prow').count())
            await pg.goto(B+'#/practice/cases/sleep-plan'); await pg.wait_for_timeout(80)
            bad=await pg.evaluate("window.CBT_VIGNETTES.filter(c=>c.id==='sleep-plan')[0].items.map((x,i)=>x.bad?i:-1).filter(i=>i>=0)")
            for i in bad: await pg.locator('input[name="flag"][data-i="%d"]'%i).check()
            await pg.locator('[data-act="x-check"]').click(); await pg.wait_for_timeout(60)
            print(name,'sleep plan:',(await pg.locator('.verdict').inner_text()),'| wording',(await pg.locator('.flag__why strong').first.inner_text()))
            await shot('sleep-plan', True)
            await pg.goto(B+'#/practice/cases/worry-ctrl'); await pg.wait_for_timeout(80); n=0
            while await pg.locator('.endcard').count()==0 and n<12:
                await pg.locator('[data-act="c-pick"]').first.click(); await pg.wait_for_timeout(25)
                await pg.locator('[data-act="c-next"]').click(); await pg.wait_for_timeout(25); n+=1
            print(name,'worry set cards:',n,'|',await pg.locator('.endcard__n').inner_text())
            o=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth"); print(name,'overflow after 1.3.0:',o)
            # ----- 1.4.0: full-screen tools, 108 quiz questions, meaning-first cards, guide section list -----
            print(name,'quiz total',await pg.evaluate("window.CBT_QUIZ.length"),'| per page min',await pg.evaluate("Math.min(...Array.from({length:27},(_,i)=>window.CBT_QUIZ.filter(q=>q.p===i+1).length))"),'| ids unique',await pg.evaluate("new Set(window.CBT_QUIZ.map(q=>q.id)).size"))
            await pg.goto(B+'#/practice/quiz/5'); await pg.wait_for_timeout(80); print(name,'quiz5 head:',(await pg.locator('.q-card__k').inner_text())[:30])
            await pg.goto(B+'#/present/22'); await pg.wait_for_timeout(80)
            print(name,'present22 tool link:',await pg.locator('.present__bar a[href^="#/tools/"]').first.get_attribute('href'))
            await pg.goto(B+'#/tools/breathe/full/22'); await pg.wait_for_timeout(120)
            print(name,'full pacer: presenting',await pg.evaluate("document.body.classList.contains('presenting')"),'| topbar',await pg.evaluate("getComputedStyle(document.querySelector('.topbar')).display"),'| exit',await pg.locator('.present__bar a').first.get_attribute('href'))
            await pg.locator('#br-btn').click(); await pg.wait_for_timeout(600); print(name,'full pacer running:',(await pg.locator('#br-btn').inner_text()))
            await shot('breathe-full')
            await pg.goto(B+'#/tools/timer/full'); await pg.wait_for_timeout(120)
            await pg.evaluate("window.__off=0;const n=Date.now;Date.now=()=>n()+window.__off")
            await pg.locator('#md-btn').click(); await pg.evaluate("window.__off=181000"); await pg.wait_for_timeout(500)
            print(name,'full timer end:',(await pg.locator('#md-clock').inner_text()),'| exit',await pg.locator('.present__bar a').first.get_attribute('href'))
            await shot('timer-full')
            await pg.goto(B+'#/tools/timer'); await pg.wait_for_timeout(120); print(name,'timer page shell back:',await pg.evaluate("getComputedStyle(document.querySelector('.topbar')).display"),'| full button',await pg.locator('a[href="#/tools/timer/full"]').count())
            bad=[]
            for r in ['#/tools/sleep/full','#/tools/breathe/x']:
                await pg.goto(B+r); await pg.wait_for_timeout(60); bad.append((await pg.locator('main').inner_text())[:14])
            print(name,'bad routes:',bad)
            await pg.goto(B+'#/practice/cards/think'); await pg.wait_for_timeout(80)
            await pg.locator('input[name="fcdir"][value="d"]').check(force=True); await pg.wait_for_timeout(120)
            front=await pg.locator('.fc__t').inner_text()
            await pg.locator('[data-act="f-flip"]').click(); await pg.wait_for_timeout(80)
            ans=await pg.locator('.fc__ans').inner_text()
            print(name,'meaning first: stored',await pg.evaluate("localStorage.getItem('csg:v1:fcDir')"),'| front has …',('\u2026' in front),'| answer',ans.split('\n')[0])
            await shot('card-meaning')
            await pg.locator('input[name="fcdir"][value="t"]').check(force=True); await pg.wait_for_timeout(80); print(name,'term first restored:',await pg.evaluate("localStorage.getItem('csg:v1:fcDir')"))
            await pg.goto(B+'#/guide'); await pg.wait_for_timeout(200)
            print(name,'guide: sections',await pg.locator('.readcol .sec').count(),'| side',await pg.locator('.jumpnav--side').is_visible(),'| bar',await pg.locator('.jump').is_visible())
            if await pg.locator('.jump').is_visible():
                await pg.locator('.jump summary').click(); await pg.locator('.jump a[data-jump="sec-tl"]').click()
            else:
                await pg.locator('.jumpnav--side a[data-jump="sec-tl"]').click()
            await pg.wait_for_timeout(1800)
            print(name,'guide jump: heading top',round(await pg.evaluate("document.getElementById('sec-tl').getBoundingClientRect().top")),'| current',await pg.locator('.jumpnav a.is-current').first.get_attribute('data-sec'))
            o=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth"); print(name,'overflow after 1.4.0:',o)
            await pg.evaluate("localStorage.removeItem('csg:v1:fcDir')")
            await pg.evaluate("['fc','pr'].forEach(k=>localStorage.removeItem('csg:v1:'+k))")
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
