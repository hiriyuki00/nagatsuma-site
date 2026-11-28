# 確認用スクリーンショット：npm run preview（http://localhost:4321）を起動してから実行する
# 例）python3 tools/shoot.py 1280 800 pc 0,800,1600,2400
#     python3 tools/shoot.py 390 844 sp 0,800,1600,2400
import sys, asyncio, os
from playwright.async_api import async_playwright

async def main():
    w, h, prefix = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
    ys = [int(v) for v in sys.argv[4].split(',')]
    url = sys.argv[5] if len(sys.argv) > 5 else 'http://localhost:4321/'
    os.makedirs('shots', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url, wait_until='networkidle')
        await pg.wait_for_timeout(1500)
        for i, y in enumerate(ys):
            # 実際のスクロールで動きを発火させる
            await pg.mouse.wheel(0, y - await pg.evaluate('scrollY'))
            await pg.wait_for_timeout(1400)
            await pg.screenshot(path=f'shots/{prefix}_{i}.png')
        print('console errors:', errs)
        await b.close()

asyncio.run(main())
