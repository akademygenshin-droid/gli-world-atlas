from playwright.sync_api import sync_playwright
import os
BASE=os.getenv("GLI_ATLAS_URL","http://127.0.0.1:8765")
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('GLI_CHROMIUM') or None, args=['--no-sandbox'])
 for width,height in [(320,640),(390,844),(768,1024),(1440,900),(844,390)]:
  pg=b.new_page(viewport={'width':width,'height':height},is_mobile=width<880,has_touch=width<880,device_scale_factor=1)
  errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
  pg.goto(BASE+'/#atlas');pg.wait_for_timeout(300)
  assert pg.title()=='ГЛИ — Атлас Эры Угасания'
  assert pg.locator('#viewport').is_visible()
  assert pg.locator('#world').evaluate('el=>el.getBoundingClientRect().width')>40
  assert pg.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,'atlas overflow')
  before=pg.locator('#world').evaluate('el=>el.style.transform')
  box=pg.locator('#viewport').bounding_box()
  x,y=box['x']+box['width']*.45,box['y']+box['height']*.35
  pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x+55,y+12,steps=6);pg.mouse.up()
  pg.wait_for_timeout(100)
  assert pg.locator('#world').evaluate('el=>el.style.transform')!=before
  pg.locator('#reset').click()
  if width<880: pg.locator('#layerToggle').click()
  check=pg.locator('#layers input').first
  count=pg.locator('#markers button').count()
  check.uncheck()
  assert pg.locator('#markers button').count()<count
  check.check()
  assert pg.locator('#markers button').count()==count
  pg.locator('#search').fill('старый дом')
  pg.locator('#searchResults [data-location="old-house"]').click()
  pg.wait_for_timeout(250)
  assert pg.locator('#detail h2').inner_text()=='Старый дом'
  pg.locator('#detail [data-floor="1"]').click()
  pg.wait_for_timeout(250)
  assert pg.locator('#mapHeading').inner_text()=='Старый дом'
  pg.locator('#quickFloors [data-floor="2"]').click()
  pg.wait_for_timeout(250)
  assert pg.locator('#mapSub').inner_text()=='Второй этаж'
  pg.locator('#plus').click();pg.wait_for_timeout(100)
  assert int(pg.locator('#zoomVal').inner_text().strip('%'))>100
  pg.goto(BASE+'/#house/2/room-10')
  pg.wait_for_timeout(250)
  assert '10' in pg.locator('#detail h2').inner_text()
  pg.locator('#detail .close').click()
  pg.wait_for_timeout(200)
  assert not pg.locator('#detail').is_visible()
  pg.goto(BASE+'/#atlas')
  pg.locator('#original').click()
  assert pg.locator('#sourceMap').is_visible()
  assert pg.locator('#sourceMap').evaluate('el=>el.complete && el.naturalWidth>0')
  pg.locator('#original').click()
  pg.locator('#dayNight').click()
  assert 'night' in pg.locator('#mapframe').get_attribute('class')
  pg.locator('#dayNight').click()
  
  for section in ['locations','organizations','chronicle','guide','sources']:
   pg.goto(f'{BASE}/#{section}')
   assert pg.locator('#pageContent h1').is_visible(),section
   assert pg.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,section,'overflow')
   if section=='locations':
    pg.locator('#catalogSearch').fill('старый дом')
    assert pg.locator('.featured-entry').is_visible()

  assert not errors,errors
  print(f'{width}x{height}: atlas, search, floors, deep link, zoom, source image, night, all 5 pages — PASS')
  pg.close()
 b.close()
