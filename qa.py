import asyncio, json
from playwright.async_api import async_playwright
B='http://localhost:8765/'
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
            routes=['#/','#/pages','#/worksheets','#/guide','#/about','#/whats-new','#/search/takot']+['#/pages/%d'%i for i in range(1,28)]+['#/present/%d'%i for i in (2,5,14,20,26)]+['#/worksheets/'+x for x in ['model','goals','thoughts','distortion','core','ba','exposure','mindful','anger','gains']]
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
            for r,f in [('#/','home'),('#/pages','pages'),('#/pages/2','p2'),('#/pages/5','p5'),('#/present/20','present'),('#/worksheets/ba','ba'),('#/worksheets/exposure','exp')]:
                await pg.goto(B+r); await pg.wait_for_timeout(250)
                await pg.screenshot(path='%s-%s.png'%(name,f), full_page=(f in('p2','p5','ba')))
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
