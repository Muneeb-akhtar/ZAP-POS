# Draws ZAP POS screens (example data) for each shop-type page, in the approved app look
# (docs/design/home-v2-approved.png in the desktop repo). Every screen shows only what the app really does
# for that business type (Zap.Core.BusinessTypes: Tables, Kitchen, Expiry, Sizes, Weighed + common screens).
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
from html import escape as e

CSS = """
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;color:#0B1220;background:#EEF3FA;-webkit-font-smoothing:antialiased}
.win{width:1366px;height:768px;display:grid;grid-template-columns:84px minmax(0,1fr);grid-template-rows:60px 1fr;overflow:hidden;background:#EEF3FA}
.top{grid-column:2;background:linear-gradient(90deg,#0A5FC0,#0B84F0);color:#fff;display:flex;align-items:center;padding:0 16px;gap:12px}
.top h1{font:700 19px 'Inter Display',Inter;margin:0}.top small{display:block;font-size:12.5px;opacity:.85;margin-top:2px}
.top .sp{flex:1}.chip{background:rgba(255,255,255,.16);border-radius:99px;padding:8px 14px;font-size:13px;font-weight:600;display:flex;gap:7px;align-items:center}
.chip i{width:8px;height:8px;border-radius:50%;background:#4ADE80;display:inline-block}
.user{background:rgba(255,255,255,.16);border-radius:12px;padding:5px 12px 5px 5px;display:flex;gap:8px;align-items:center;font-size:13px}
.user b{display:block;font-size:13.5px}.user span{font-size:11.5px;opacity:.85}.av{width:30px;height:30px;border-radius:8px;background:#FFD60A;color:#0B1220;font-weight:800;display:grid;place-items:center;font-size:12px}
.logo{grid-row:1;grid-column:1;background:#0A5FC0;display:grid;place-items:center}.logo div{width:42px;height:42px;border-radius:11px;background:linear-gradient(#3AA0F5,#0A5FC0);display:grid;place-items:center;box-shadow:0 0 0 2px rgba(255,255,255,.25)}
.rail{grid-row:2;background:#F6F8FC;border-right:1px solid #E3E9F2;padding:6px 6px;display:flex;flex-direction:column;gap:2px}
.rail div{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;font-weight:600;color:#334155;padding:6px 0;border-radius:12px}
.rail div.on{background:#fff;box-shadow:0 1px 4px rgba(15,23,42,.08);color:#0A5FC0}
.rail em{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font-style:normal;font-size:15px}
.main{grid-column:2;grid-row:2;padding:14px;display:flex;gap:14px;min-height:0}
.col{flex:1;display:flex;flex-direction:column;gap:12px;min-width:0}
.search{background:#fff;border:2px solid #0B84F0;border-radius:14px;height:50px;display:flex;align-items:center;padding:0 14px;gap:10px;color:#64748B;font-size:16px}
.search .sp{flex:1}.pill{font-size:12.5px;font-weight:600;padding:4px 10px;border-radius:99px;background:#F1F5F9;color:#334155}
.cats{display:flex;gap:8px;flex-wrap:nowrap;overflow:hidden}.cats span{background:#fff;border:1px solid #E3E9F2;border-radius:10px;padding:8px 13px;font-size:14px;font-weight:600;white-space:nowrap}
.cats span.on{background:#0B84F0;color:#fff;border-color:#0B84F0}.cats small{color:#94A3B8;font-weight:500;margin-left:4px}.cats .on small{color:#CFE6FF}
.tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.tile{background:#fff;border-radius:14px;overflow:hidden;border:2px solid transparent;box-shadow:0 1px 3px rgba(15,23,42,.06);position:relative}
.tile.sel{border-color:#0B84F0}.tile .img{height:72px;display:grid;place-items:center;font-size:38px}
.tile .q{position:absolute;top:8px;right:8px;background:#0B1220;color:#fff;font-weight:800;font-size:12.5px;padding:3px 8px;border-radius:99px}
.tile .t{padding:8px 11px 10px}.tile b{display:block;font-size:13.5px;font-weight:600;height:34px;line-height:1.25;overflow:hidden}
.tile .p{font-weight:800;font-size:16px;margin-top:4px}.tile .p small{font-weight:500;color:#64748B;font-size:12px}
.tile .s{font-size:12px;color:#64748B;margin-top:2px}.tile .s.w{color:#B45309;font-weight:600}.tile .s.bad{color:#DC2626;font-weight:600}
.bill{flex:none;width:404px;background:#0B1424;border-radius:18px;color:#fff;display:flex;flex-direction:column;padding:14px;gap:10px}
.bh{display:flex;align-items:center;gap:8px}.bh h2{font:700 19px 'Inter Display',Inter;margin:0}.bh small{display:block;color:#94A3B8;font-size:12px;margin-top:2px}.bh .sp{flex:1}
.dk{background:#1A2538;border-radius:10px;padding:7px 11px;font-size:13px;font-weight:600;color:#CBD5E1}.dk.bl{background:#0B84F0;color:#fff}
.cust{border:1px dashed #334155;border-radius:12px;padding:9px 12px;font-size:13.5px;color:#CBD5E1;display:flex;justify-content:space-between}.cust b{color:#5AB2FF}
.lines{flex:1;display:flex;flex-direction:column;gap:0;overflow:hidden}
.ln{display:flex;align-items:center;gap:10px;padding:8px 2px;border-bottom:1px solid #1C2840}.ln .ic{width:30px;height:30px;border-radius:8px;background:#1A2538;display:grid;place-items:center;font-size:16px}
.ln .n{flex:1;min-width:0}.ln .n b{display:block;font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ln .n small{color:#94A3B8;font-size:11.5px}.ln .n small.k{color:#FFD60A}
.ln .qty{background:#1A2538;border-radius:8px;padding:5px 10px;font-size:13px;font-weight:700}.ln .am{width:66px;text-align:right;font-weight:700;font-size:14px}
.acts{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.acts span{background:#152036;border-radius:10px;padding:8px 0;text-align:center;font-size:12.5px;font-weight:600;color:#CBD5E1}.acts span.r{color:#FCA5A5;background:#2A1520}
.tot{display:flex;justify-content:space-between;align-items:flex-end}.tot div{font-size:12.5px;color:#94A3B8;line-height:1.5}.tot b{color:#FFD60A;font:800 30px 'Inter Display',Inter}
.pays{display:grid;grid-template-columns:repeat(4,1fr);background:#152036;border-radius:12px;padding:3px}.pays span{text-align:center;padding:7px 0;font-size:13.5px;font-weight:600;color:#94A3B8;border-radius:9px}.pays .on{background:#0B84F0;color:#fff}
.go{background:linear-gradient(#2B95FF,#0B6FDB);border-radius:14px;text-align:center;padding:14px;font-weight:700;font-size:17px}
.panel{background:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(15,23,42,.06);padding:18px 20px;min-width:0}
.ph{display:flex;align-items:center;gap:10px;margin-bottom:14px}.ph h3{font:700 20px 'Inter Display',Inter;margin:0}.ph .sp{flex:1}.ph p{margin:3px 0 0;color:#64748B;font-size:13.5px}
.btn{font-weight:600;font-size:14px;padding:9px 16px;border-radius:10px;border:1px solid #DCE3EC;background:#fff}.btn.p{background:#0B84F0;border-color:#0B84F0;color:#fff}
table{width:100%;border-collapse:collapse;font-size:14px}th{text-align:left;color:#64748B;font-weight:600;font-size:12.5px;padding:8px 10px;border-bottom:1px solid #E5EAF1}td{padding:10px;border-bottom:1px solid #EEF2F7}
.num{text-align:right}.tag{display:inline-block;padding:3px 10px;border-radius:99px;font-size:12.5px;font-weight:700}
.g{background:#DCFCE7;color:#166534}.r{background:#FEE2E2;color:#991B1B}.a{background:#FEF3C7;color:#92400E}.b{background:#E8F1FF;color:#075FB3}.nn{background:#F1F5F9;color:#334155}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px}.stat{border:1px solid #E5EAF1;border-radius:12px;padding:11px 14px}.stat span{font-size:12.5px;color:#64748B}.stat b{display:block;font:700 21px 'Inter Display',Inter;margin-top:2px}
.note{font-size:13px;color:#64748B;margin-top:12px;line-height:1.5}
.tbl{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}.tb{border-radius:14px;padding:16px;min-height:150px;border:2px solid #E5EAF1;background:#fff}.tb b{font:700 18px 'Inter Display',Inter}.tb div{font-size:13px;color:#64748B;margin-top:6px}
.tb{background:#DCF3E7;border-color:#B7E4CB}.tb.busy{border-color:#F2C27C;background:#FBE3BD}.tb .am{font-weight:700;color:#0B1220;font-size:15px}
.paper{width:300px;background:#fff;border-radius:4px;box-shadow:0 8px 24px rgba(15,23,42,.14);padding:18px 18px 22px;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:13.5px;line-height:1.55}
.paper h4{text-align:center;margin:0 0 6px;font-size:16px}.paper hr{border:0;border-top:1px dashed #94A3B8;margin:8px 0}.paper .big{font-size:20px;font-weight:800;text-align:center}
.grid{display:grid;grid-template-columns:110px repeat(5,1fr);gap:8px;font-size:14px}.grid div{padding:12px 8px;border-radius:10px;text-align:center;border:1px solid #E5EAF1}.grid .h{border:0;color:#64748B;font-weight:600;font-size:13px}
.grid .c{font-weight:700}.grid .z{color:#CBD5E1}.grid .sel{border:2px solid #0B84F0;background:#F2F8FF}
.lab{width:250px;height:150px;background:#fff;border-radius:6px;box-shadow:0 4px 14px rgba(15,23,42,.12);padding:12px 14px;display:flex;flex-direction:column}
.lab b{font-size:15px}.lab .bc{flex:1;margin:8px 0 4px;background:repeating-linear-gradient(90deg,#0B1220 0 2px,#fff 2px 4px,#0B1220 4px 5px,#fff 5px 8px,#0B1220 8px 11px,#fff 11px 12px)}
.lab .pr{display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:12px}.lab .pr strong{font-size:18px;font-family:Inter}
.bars{display:flex;align-items:flex-end;gap:10px;height:200px;padding-top:10px}.bars div{flex:1;background:#0B84F0;border-radius:6px 6px 0 0;position:relative}.bars div span{position:absolute;bottom:-22px;left:0;right:0;text-align:center;font-size:12px;color:#64748B}
.hb{display:flex;align-items:center;gap:10px;margin:9px 0;font-size:14px}.hb span{width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hb i{height:12px;border-radius:6px;background:#0B84F0;display:block}.hb b{margin-left:auto;font-size:13.5px}
.form{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}.form label{font-size:13px;color:#64748B;display:grid;gap:5px}.form .in{font-size:15px;color:#0B1220;padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px;background:#fff}
"""

RAIL = [('Home', '🏠', '#0B84F0'), ('Sales', '🛒', '#10B981'), ('Inventory', '📦', '#F59E0B'), ('Categories', '🏷️', '#EC4899'),
        ('Purchases', '🚚', '#F97316'), ('Parties', '👥', '#10B981'), ('Ledger', '📒', '#6366F1'), ('Cash drawer', '💵', '#22C55E'),
        ('Labels', '🔖', '#64748B'), ('Analytics', '📊', '#8B5CF6'), ('Expenses', '🧾', '#EF4444'), ('Support', '🎧', '#06B6D4')]

def frame(shop, counter, on, body, user=('Muneeb', 'Owner')):
    rail = ''.join(f'<div class="{"on" if n == on else ""}"><em style="background:{c}22">{i}</em>{n}</div>' for n, i, c in RAIL)
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="win">
<div class="logo"><div><svg width="24" height="24" viewBox="0 0 32 32"><path d="M18 4 8 18h7l-2 10 10-14h-7z" fill="#fff"/></svg></div></div>
<div class="top"><div><h1>{e(shop)}</h1><small>{e(counter)}</small></div><div class="sp"></div>
<span class="chip"><i></i>Main PC connected</span><span class="chip">Cloud synced 11:40 am</span>
<div class="user"><div class="av">{user[0][:2].upper()}</div><div><b>{e(user[0])}</b><span>{e(user[1])}</span></div></div></div>
<div class="rail">{rail}</div><div class="main">{body}</div></div></body></html>"""

def counter(s):
    c = s['counter']
    cats = '<span class="on">★ Favourites</span>' + ''.join(f'<span>{e(n)}<small>{k}</small></span>' for n, k in c['cats'])
    tiles = ''
    for t in c['tiles']:
        name, emo, price, unit, stock, q = (t + [None] * 6)[:6]
        cls = 'bad' if stock and stock.startswith(('Out', 'Expired')) else ('w' if stock and stock.startswith(('Only', 'Expires')) else '')
        tiles += f'<div class="tile{" sel" if q else ""}">{f"<span class=q>{e(q)}</span>" if q else ""}<div class="img" style="background:linear-gradient(#F5F8FD,#E9F0FA)">{emo}</div><div class="t"><b>{e(name)}</b><div class="p">Rs {price}{f"<small> / {unit}</small>" if unit else ""}</div><div class="s {cls}">{e(stock or "")}</div></div></div>'
    lines = ''
    for l in c['lines']:
        name, emo, sub, qty, am = l
        k = ' k' if sub.startswith(('Sent', 'Size', 'Batch')) else ''
        lines += f'<div class="ln"><div class="ic">{emo}</div><div class="n"><b>{e(name)}</b><small class="{k.strip()}">{e(sub)}</small></div><span class="qty">{e(qty)}</span><span class="am">{am}</span></div>'
    acts = ''.join(f'<span class="{"r" if a == "Clear" else ""}">{e(a)}</span>' for a in c['acts'])
    pays = ''.join(f'<span class="{"on" if i == 0 else ""}">{p}</span>' for i, p in enumerate(c.get('pays', ['Cash', 'Card', 'Wallet', 'Udhaar'])))
    body = f"""<div class="col"><div class="search">▥ <span>{e(c['search'])}</span><span class="sp"></span><span class="pill">● Scanner ready</span><span class="pill">F2</span></div>
<div class="cats">{cats}</div><div class="tiles">{tiles}</div></div>
<div class="bill"><div class="bh"><div><h2>{e(c['bill'])}</h2><small>{e(c['billSub'])}</small></div><span class="sp"></span>{''.join(f'<span class="dk{" bl" if i else ""}">{e(x)}</span>' for i, x in enumerate(c.get('billBtns', ['Held 2', '+'])))}</div>
<div class="cust"><span>{e(c['cust'])}</span><b>{e(c.get('custBtn', 'Add customer'))}</b></div>
<div class="lines">{lines}</div><div class="acts">{acts}</div>
<div class="tot"><div>Subtotal Rs {c['subtotal']}<br>{e(c.get('extra', 'Discount Rs 0'))}</div><b>Rs {c['total']}</b></div>
<div class="pays">{pays}</div><div class="go">⚡ {e(c.get('go', 'Pay Rs ' + c['total'] + ' and print'))} <span class="pill" style="background:#ffffff33;color:#fff">F8</span></div></div>"""
    return frame(s['shop'], c.get('where', 'Counter C1 · Shift open since 9:02 am'), 'Home', body, c.get('user', ('Ali', 'Cashier')))

def panel(title, sub, inner, right=''):
    return f'<div class="col"><div class="panel" style="flex:1"><div class="ph"><div><h3>{e(title)}</h3><p>{e(sub)}</p></div><span class="sp"></span>{right}</div>{inner}</div></div>'

def tablehtml(head, rows, nums=()):
    th = ''.join(f'<th class="{"num" if i in nums else ""}">{e(h)}</th>' for i, h in enumerate(head))
    tr = ''.join('<tr>' + ''.join(f'<td class="{"num" if i in nums else ""}">{c}</td>' for i, c in enumerate(r)) + '</tr>' for r in rows)
    return f'<table><tr>{th}</tr>{tr}</table>'

def stats(items):
    return '<div class="stats">' + ''.join(f'<div class="stat"><span>{e(a)}</span><b{" style=color:#B91C1C" if len(x) > 2 else ""}>{b}</b></div>' for x in items for a, b in [x[:2]]) + '</div>'

def screen(s, kind, d):
    shop, where = s['shop'], 'Back office · ' + d.get('role', 'Owner')
    if kind == 'tables':
        cells = ''
        for t in d['tables']:
            name, st, info = t
            cls = 'busy' if st == 'busy' else ''
            cells += f'<div class="tb {cls}"><b>{e(name)}</b><div>{info}</div></div>'
        inner = f'<div class="tbl">{cells}</div><div class="note">{e(d["note"])}</div>'
        return frame(shop, 'Counter C1 · Waiter: Bilal', 'Home', panel('Tables', d['sub'], inner, '<span class="tag g">Free</span><span class="tag a">Running order</span>'), ('Bilal', 'Waiter'))
    if kind == 'kitchen':
        tk = ''.join(f'<div class="paper"><h4>{e(k["station"])}</h4><div class="big">{e(k["no"])}</div><div style="text-align:center">{e(k["head"])}</div><hr>' + ''.join(f'<div><b>{q} ×</b> {e(n)}</div>' + (f'<div style="padding-left:30px;color:#475569">{e(m)}</div>' if m else '') for q, n, m in k['items']) + f'<hr><div>{e(k["foot"])}</div></div>' for k in d['tickets'])
        inner = f'<div style="display:flex;gap:28px;align-items:flex-start;padding:6px 4px">{tk}<div style="flex:1;font-size:15px;line-height:1.6"><div class="tag g" style="margin-bottom:10px">{e(d["ok"])}</div><div>{e(d["text"])}</div></div></div>'
        return frame(shop, 'Counter C1 · Shift open since 11:00 am', 'Home', panel('Sent to kitchen', d['sub'], inner), ('Ali', 'Cashier'))
    if kind == 'table':
        inner = (stats(d['stats']) if d.get('stats') else '') + tablehtml(d['head'], d['rows'], d.get('nums', ())) + (f'<div class="note">{e(d["note"])}</div>' if d.get('note') else '')
        return frame(shop, where, d['on'], panel(d['title'], d['sub'], inner, d.get('right', '')), ('Muneeb', 'Owner'))
    if kind == 'sizes':
        sz = d['sizes']; g = '<div class="h"></div>' + ''.join(f'<div class="h">{e(x)}</div>' for x in sz)
        for colour, row in d['rows']:
            g += f'<div class="h" style="text-align:left">{e(colour)}</div>' + ''.join(f'<div class="{"sel" if v == "SEL" else ("z" if v == 0 else "")}">{("<span class=c>" + str(d["selQty"]) + " in stock</span>") if v == "SEL" else ("—" if v == 0 else str(v) + " in stock")}</div>' for v in row)
        inner = f'<div style="display:flex;gap:18px;align-items:center;margin-bottom:16px"><div style="font-size:44px">{d["emo"]}</div><div><b style="font-size:17px">{e(d["item"])}</b><div style="color:#64748B;font-size:14px">{e(d["itemSub"])}</div></div></div><div class="grid" style="grid-template-columns:110px repeat({len(sz)},1fr)">{g}</div><div style="display:flex;gap:10px;margin-top:16px;align-items:center"><span class="btn">Quantity: 1</span><span class="btn p">Add {e(d["selName"])} to the bill</span></div><div class="note">{e(d["note"])}</div>'
        return frame(shop, 'Counter C1 · Shift open since 10:30 am', 'Home', panel('Pick size and colour', d['sub'], inner), ('Ali', 'Cashier'))
    if kind == 'labels':
        labs = ''.join(f'<div class="lab"><b>{e(n)}</b><span style="font-size:12px;color:#64748B">{e(x)}</span><div class="bc"></div><div class="pr"><span>{c}</span><strong>Rs {p}</strong></div></div>' for n, x, c, p in d['labels'])
        inner = f'<div style="display:flex;gap:28px"><div style="display:grid;grid-template-columns:repeat(2,250px);gap:18px">{labs}</div><div style="flex:1">{tablehtml(["Product", "Labels"], d["rows"], (1,))}<div style="margin-top:14px;display:flex;gap:10px"><span class="btn">{e(d["size"])}</span><span class="btn p">Print {d["count"]} labels</span></div><div class="note">{e(d["note"])}</div></div></div>'
        return frame(shop, where, 'Labels', panel('Labels', d['sub'], inner), ('Muneeb', 'Owner'))
    if kind == 'analytics':
        mx = max(v for _, v in d['hours'])
        bars = ''.join(f'<div style="height:{v / mx * 100:.0f}%"><span>{h}</span></div>' for h, v in d['hours'])
        tmx = max(v for _, v, _ in d['top'])
        top = ''.join(f'<div class="hb"><span>{e(n)}</span><i style="width:{v / tmx * 220:.0f}px"></i><b>Rs {t}</b></div>' for n, v, t in d['top'])
        inner = stats(d['stats']) + f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:30px"><div><b style="font-size:15px">Busiest hours</b><div class="bars">{bars}</div></div><div><b style="font-size:15px">Best sellers</b>{top}</div></div>'
        return frame(shop, where, 'Analytics', panel('Business analytics', d['sub'], inner, '<span class="btn">Today</span><span class="btn p">This month</span>'), ('Muneeb', 'Owner'))
    if kind == 'return':
        f = ''.join(f'<label>{e(a)}<div class="in">{e(b)}</div></label>' for a, b in d['fields'])
        inner = f'<div style="display:grid;grid-template-columns:1.2fr 1fr;gap:24px"><div><div class="form">{f}</div><div style="display:flex;gap:10px;margin-top:16px"><span class="btn p">{e(d["go"])}</span><span class="btn">Cancel</span></div><div class="note">{e(d["note"])}</div></div><div class="paper" style="width:auto">' + d['slip'] + '</div></div>'
        return frame(shop, 'Counter C1 · Shift open since 10:30 am', 'Home', panel(d['title'], d['sub'], inner), ('Ali', 'Cashier'))
    raise ValueError(kind)

if __name__ == '__main__':
    import importlib.util
    spec = importlib.util.spec_from_file_location('shops', os.path.join(HERE, 'shops.py')); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    from playwright.sync_api import sync_playwright
    only = sys.argv[1:] or list(m.SHOPS)
    os.makedirs(os.path.join(HERE, 'png'), exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1366, 'height': 768})
        for slug in only:
            s = m.SHOPS[slug]
            pages = [counter(s)] + [screen(s, sc['kind'], sc) for sc in s['screens']]
            for i, h in enumerate(pages):
                pg.set_content(h); pg.wait_for_timeout(150)
                pg.screenshot(path=os.path.join(HERE, 'png', f'{slug}-{i}.png'))
            print(slug, len(pages))
        b.close()
