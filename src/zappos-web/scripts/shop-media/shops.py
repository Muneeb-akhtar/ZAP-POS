# Example data for each shop page's screens and video. Names, numbers and shops are made up (marked "example data" on the site).
ACTS = ['Hold', 'Discount', 'Return', 'Clear']

SHOPS = {}

SHOPS['pharmacy-pos'] = dict(
    name='Pharmacy', title='Pharmacy software', tagline='Expiry dates  ·  Batches  ·  Suppliers  ·  Fast billing',
    shop='Al-Shifa Pharmacy',
    counter=dict(search='Scan a barcode, or search a medicine by name',
        cats=[('Tablets', 412), ('Syrups', 96), ('Injections', 38), ('Drops & ointments', 74), ('Baby care', 51)],
        tiles=[['Panadol 500 mg (strip)', '💊', '35', None, '186 in stock', '×2'], ['Augmentin 625 mg', '💊', '415', None, '24 in stock', '×1'],
               ['Brufen syrup 120 ml', '🧴', '160', None, '31 in stock'], ['Risek 20 mg', '💊', '320', None, '18 in stock', '×1'],
               ['ORS sachet', '🥤', '30', None, '140 in stock', '×5'], ['Calpol drops 15 ml', '💧', '145', None, 'Expires 9 Jan', None],
               ['Insulin pen (Mixtard)', '💉', '1,350', None, 'Only 3 left'], ['Vitamin C 500 mg', '🍊', '420', None, '22 in stock'],
               ['Dettol 250 ml', '🧴', '330', None, '40 in stock'], ['Old cough syrup', '🧴', '190', None, 'Expired, can\'t sell']],
        bill='Bill #2214', billSub='5 items · started 4:18 pm', cust='Walk-in customer · add for udhaar',
        lines=[('Panadol 500 mg (strip)', '💊', 'Batch PN2611 · exp 08/2027', '2', '70'), ('Augmentin 625 mg', '💊', 'Batch AG0412 · exp 03/2027', '1', '415'),
               ('Risek 20 mg', '💊', 'Rs 320', '1', '320'), ('ORS sachet', '🥤', 'Rs 30', '5', '150')],
        acts=ACTS, subtotal='955', total='955'),
    screens=[
        dict(kind='table', on='Inventory', title='Expiring products (6)', sub='Past their expiry date, or within 30 days of it. Sell them first, or take them off the shelf.',
             head=['Medicine', 'Batch', 'Supplier', 'In stock', 'Expiry'], nums=(3,),
             rows=[['Old cough syrup 120 ml', 'CS0921', 'Hilal Distributors', '4', '<span class="tag r">Expired 2 Dec</span>'],
                   ['Calpol drops 15 ml', 'CP1145', 'Muller & Phipps', '9', '<span class="tag a">9 Jan 2027</span>'],
                   ['Flagyl 400 mg', 'FG2207', 'IBL', '30', '<span class="tag a">12 Jan 2027</span>'],
                   ['Eye drops (Tears Naturale)', 'TN0310', 'Hilal Distributors', '6', '<span class="tag a">14 Jan 2027</span>'],
                   ['Multivitamin syrup', 'MV0802', 'IBL', '11', '<span class="tag a">15 Jan 2027</span>']],
             note='An expired product is refused at the counter, so it can\'t be sold by mistake. Broken or expired stock is written off with a reason.'),
        dict(kind='table', on='Purchases', title='New purchase · Hilal Distributors', sub='Each line keeps its batch, expiry date, cost and sale price.',
             head=['#', 'Item', 'Expiry date', 'Qty', 'Unit cost', 'Disc %', 'Sale price', 'Total'], nums=(3, 4, 5, 6, 7),
             rows=[['1', 'Panadol 500 mg (strip)', '31/08/2027', '200', '28.00', '2', '35', '5,488'], ['2', 'Augmentin 625 mg', '31/03/2027', '30', '352.00', '3', '415', '10,243'],
                   ['3', 'Brufen syrup 120 ml', '30/11/2027', '24', '128.00', '0', '160', '3,072'], ['4', 'Risek 20 mg', '31/05/2028', '20', '265.00', '2', '320', '5,194']],
             note='Saving the purchase adds the stock and puts the amount on Hilal Distributors\' account in the ledger.',
             right='<span class="btn">Save as draft</span><span class="btn p">Save purchase · Rs 23,997</span>'),
        dict(kind='table', on='Ledger', title='Parties and ledger', sub='What you owe each supplier, and what each customer owes you.',
             stats=[('Suppliers', '14'), ('You owe suppliers', 'Rs 286,400'), ('Customers on udhaar', '23'), ('Customers owe you', 'Rs 48,750')],
             head=['Party', 'Type', 'Phone', 'Ledger balance'], nums=(3,),
             rows=[['Hilal Distributors', 'Supplier', '042 3571 2200', 'You owe Rs 123,997'], ['Muller & Phipps', 'Supplier', '042 3587 4410', 'You owe Rs 96,200'],
                   ['IBL', 'Supplier', '021 3456 7810', 'You owe Rs 66,203'], ['Dr. Saima Clinic', 'Customer', '0300 4412233', 'Owes you Rs 12,400']]),
    ],
    captions=[('Fast billing', 'Scan or search a medicine. Batch and expiry on the bill.'), ('Expiring products', 'Near-expiry list. Expired medicine is refused.'),
              ('Purchases', 'Batch, expiry, cost and sale price on each line.'), ('Suppliers and udhaar', 'What you owe, and what customers owe you.')])

SHOPS['restaurant-pos'] = dict(
    name='Restaurant', title='Restaurant software', tagline='Tables  ·  Kitchen tickets  ·  Takeaway  ·  Delivery',
    shop='Lahori Darbar Restaurant',
    counter=dict(search='Search the menu, or scan',
        cats=[('Starters', 14), ('Main course', 22), ('BBQ', 18), ('Rice & biryani', 9), ('Bread', 7), ('Drinks', 16)],
        tiles=[['Chicken Karahi (half)', '🍲', '1,250', None, '', '×1'], ['Seekh Kabab (4 pcs)', '🍢', '720', None, ''], ['Chicken Tikka', '🍗', '650', None, '', '×2'],
               ['Mutton Biryani', '🍛', '850', None, ''], ['Daal Mash', '🥘', '480', None, ''], ['Garlic Naan', '🫓', '120', None, '', '×4'],
               ['Raita', '🥣', '90', None, '', '×1'], ['Mint Margarita', '🍹', '280', None, ''], ['Soft drink 1.5 L', '🥤', '260', None, '', '×1'], ['Kheer', '🍮', '250', None, '']],
        bill='Bill #0418 · Table 4', billSub='9 items · 4 guests · since 8:12 pm', cust='Waiter: Bilal · Dine-in', custBtn='Change table',
        billBtns=['Kitchen', '+'],
        lines=[('Chicken Karahi (half)', '🍲', 'Sent to kitchen · Rs 1,250', '1', '1,250'), ('Chicken Tikka', '🍗', 'Sent to kitchen · Rs 650', '2', '1,300'),
               ('Garlic Naan', '🫓', 'Sent to kitchen · Rs 120', '4', '480'), ('Raita', '🥣', 'Rs 90', '1', '90'), ('Soft drink 1.5 L', '🥤', 'Rs 260', '1', '260')],
        acts=ACTS, subtotal='3,380', total='3,380', where='Counter C1 · Shift open since 12:00 pm'),
    screens=[
        dict(kind='tables', sub='Green is free, amber has a running order. Tap a table to open its bill.',
             tables=[('Table 1', 'busy', 'C1-12 · Counter 1'), ('Table 2', 'free', 'free'), ('Table 3', 'busy', 'C2-07 · Counter 2'),
                     ('Table 4', 'busy', 'C1-18 · Counter 1'), ('Table 5', 'free', 'free'), ('Family 1', 'busy', 'C1-09 · Counter 1'),
                     ('Family 2', 'free', 'free'), ('Family 3', 'busy', 'C2-11 · Counter 2'), ('Roof 1', 'free', 'free'), ('Roof 2', 'busy', 'C2-10 · Counter 2')],
             note='Open tables stay open on their counter even if the internet drops, and other counters see them as taken.'),
        dict(kind='kitchen', sub='Each dish prints at its own station: the grill, the kitchen or the drinks counter.',
             tickets=[dict(station='GRILL', no='C1-18', head='Table 4 · Bilal · 8:14 pm', items=[('2', 'Chicken Tikka', 'less spicy'), ('1', 'Seekh Kabab (4 pcs)', '')], foot='Printed 8:14 pm'),
                      dict(station='KITCHEN', no='C1-18', head='Table 4 · Bilal · 8:14 pm', items=[('1', 'Chicken Karahi (half)', 'extra ginger'), ('4', 'Garlic Naan', '')], foot='Printed 8:14 pm'),
                      dict(station='DRINKS', no='C1-18', head='Table 4 · Bilal · 8:15 pm', items=[('1', 'Soft drink 1.5 L', ''), ('2', 'Mint Margarita', '')], foot='Printed 8:15 pm')],
             ok='Sent to kitchen: Grill ✓  Kitchen ✓', text='If a printer is off, the bill says so and Reprint kitchen sends it again. A dish removed after it reached the kitchen is recorded as waste.'),
        dict(kind='table', on='Sales', title='Today\'s orders', sub='Dine-in, takeaway and delivery in one list.',
             stats=[('Bills today', '142'), ('Sales today', 'Rs 418,650'), ('Delivery', '31'), ('Open tables', '5')],
             head=['Bill', 'Type', 'Table / customer', 'Status', 'Total'], nums=(4,),
             rows=[['#0418', 'Dine-in', 'Table 4', '<span class="tag b">Open</span>', 'Rs 3,380'], ['#0417', 'Delivery', 'Hamza · 0321 7654321 · DHA Phase 5', '<span class="tag a">With rider</span>', 'Rs 2,640'],
                   ['#0416', 'Takeaway', 'Walk-in', '<span class="tag g">Paid</span>', 'Rs 1,180'], ['#0415', 'Dine-in', 'Family 1', '<span class="tag b">Open</span>', 'Rs 6,720'],
                   ['#0414', 'Dine-in', 'Table 3', '<span class="tag b">Open</span>', 'Rs 4,860']]),
    ],
    captions=[('Table bills', 'Order by table, send dishes to the kitchen.'), ('Table map', 'Free and busy tables, on every counter.'),
              ('Kitchen tickets', 'Each dish prints at its own station.'), ('Every order', 'Dine-in, takeaway and delivery in one list.')])

# ---- shared screen builders ----
def expiring(rows, sub='Past their expiry date, or within 30 days of it. Sell them first, or take them off the shelf.', note="An expired product is refused at the counter, so it can't be sold by mistake."):
    return dict(kind='table', on='Inventory', title=f'Expiring products ({len(rows) + 2})', sub=sub, head=['Product', 'Batch', 'Supplier', 'In stock', 'Expiry'], nums=(3,),
                rows=[[a, b, c, d, f'<span class="tag {"r" if x.startswith("Expired") else "a"}">{x}</span>'] for a, b, c, d, x in rows], note=note)

def purchase(supplier, rows, total, expiry=False):
    head = ['#', 'Item'] + (['Expiry date'] if expiry else []) + ['Qty', 'Unit cost', 'Disc %', 'Sale price', 'Total']
    n = len(head)
    return dict(kind='table', on='Purchases', title=f'New purchase · {supplier}', sub='Stock goes up when you save, and the amount goes on the supplier\'s account.',
                head=head, nums=tuple(range(3 if expiry else 2, n)),
                rows=[[str(i + 1)] + r for i, r in enumerate(rows)], right=f'<span class="btn">Save as draft</span><span class="btn p">Save purchase · Rs {total}</span>',
                note='Low-stock items show on the buying list, so you know what to order next time.')

def ledger(stats_, rows, sub='Udhaar limits and balances for customers, and what you owe each supplier.'):
    return dict(kind='table', on='Parties', title='Parties and ledger', sub=sub, stats=stats_, head=['Party', 'Type', 'Phone', 'Udhaar limit', 'Ledger balance'], nums=(3, 4), rows=rows)

def labels(rows, labs, size='50 × 30 mm'):
    return dict(kind='labels', sub='Barcode labels with name and price, printed on a label printer.', rows=[[a, str(b)] for a, b in rows], labels=labs,
                size=f'Size: {size}', count=sum(b for _, b in rows), note='Print labels for a whole purchase in one go, so new stock is ready to scan.')

def analytics(stats_, hours, top, sub='What sold, when it sold, and how customers paid.'):
    return dict(kind='analytics', sub=sub, stats=stats_, hours=hours, top=top)

def exchange(item, size_old, size_new, price):
    return dict(kind='return', title='Return or exchange', sub='Find the bill, choose what comes back, and give a credit note or swap it.',
                fields=[('Bill', 'LB-1-004512 · 12 Dec · Rs ' + price), ('Item coming back', item + ' · ' + size_old), ('Why is it coming back?', 'Wrong size'),
                        ('Goes back into stock', 'Yes'), ('Customer takes instead', item + ' · ' + size_new), ('Manager PIN', '••••')],
                go='Approve the exchange', note='Every refund needs a manager PIN. The original bill is never edited; the return gets its own credit note number.',
                slip=f'<h4>CREDIT NOTE</h4><div style="text-align:center">LB-CN-2026-00087</div><hr><div>Return: {item}<br>{size_old} · Rs {price}</div><hr><div>Exchanged for {size_new}</div><div>Balance: Rs 0</div><hr><div>Exchange within 7 days<br>with this receipt</div>')

HOURS_SHOP = [('10', 22), ('12', 48), ('2', 41), ('4', 55), ('6', 78), ('8', 92), ('10p', 40)]
HOURS_FOOD = [('12', 40), ('2', 58), ('4', 30), ('6', 46), ('8', 95), ('10', 82), ('12a', 35)]

SHOPS['fast-food-pos'] = dict(
    name='Cafe & fast food', title='Fast food & cafe software', tagline='Quick orders  ·  Kitchen tickets  ·  Tables  ·  Best sellers',
    shop='Burger Point Cafe',
    counter=dict(search='Search the menu, or scan',
        cats=[('Burgers', 12), ('Pizza', 9), ('Fries & sides', 8), ('Sandwiches', 6), ('Coffee & tea', 11), ('Cold drinks', 10)],
        tiles=[['Zinger Burger', '🍔', '550', None, '', '×2'], ['Beef Smash Burger', '🍔', '790', None, ''], ['Chicken Tikka Pizza (M)', '🍕', '1,290', None, '', '×1'],
               ['Loaded Fries', '🍟', '450', None, '', '×1'], ['Chicken Wings (6)', '🍗', '620', None, ''], ['Club Sandwich', '🥪', '590', None, ''],
               ['Cappuccino', '☕', '420', None, '', '×2'], ['Doodh Patti', '🍵', '150', None, ''], ['Mint Lemonade', '🍋', '320', None, ''], ['Soft drink can', '🥤', '150', None, '', '×2']],
        bill='Bill #0731 · Takeaway', billSub='8 items · started 7:42 pm', cust='Walk-in customer · Takeaway', custBtn='Dine-in / Delivery', billBtns=['Kitchen', '+'],
        lines=[('Zinger Burger', '🍔', 'Sent to kitchen · Rs 550', '2', '1,100'), ('Chicken Tikka Pizza (M)', '🍕', 'Sent to kitchen · Rs 1,290', '1', '1,290'),
               ('Loaded Fries', '🍟', 'Sent to kitchen · Rs 450', '1', '450'), ('Cappuccino', '☕', 'Rs 420', '2', '840'), ('Soft drink can', '🥤', 'Rs 150', '2', '300')],
        acts=ACTS, subtotal='3,980', total='3,980', where='Counter C1 · Shift open since 12:00 pm'),
    screens=[
        dict(kind='kitchen', sub='Burgers print in the kitchen, coffee at the bar. The order number is on every slip.',
             tickets=[dict(station='KITCHEN', no='C1-31', head='Takeaway · Ali · 7:44 pm', items=[('2', 'Zinger Burger', 'no mayo on one'), ('1', 'Chicken Tikka Pizza (M)', ''), ('1', 'Loaded Fries', '')], foot='Printed 7:44 pm'),
                      dict(station='BAR', no='C1-31', head='Takeaway · Ali · 7:44 pm', items=[('2', 'Cappuccino', 'one less sugar')], foot='Printed 7:44 pm')],
             ok='Sent to kitchen: Kitchen ✓  Bar ✓', text='The counter keeps billing and printing tickets even when the internet drops. Reprint kitchen sends a ticket again if a printer jams.'),
        dict(kind='tables', sub='Green is free, amber has a running order. Tap a table to open its bill.',
             tables=[('Table 1', 'busy', 'C1-28 · Counter 1'), ('Table 2', 'free', 'free'), ('Table 3', 'free', 'free'), ('Table 4', 'busy', 'C1-30 · Counter 1'), ('Table 5', 'busy', 'C2-14 · Counter 2'),
                     ('Table 6', 'free', 'free'), ('Lawn 1', 'busy', 'C2-12 · Counter 2'), ('Lawn 2', 'free', 'free'), ('Lawn 3', 'free', 'free'), ('Lawn 4', 'busy', 'C1-25 · Counter 1')],
             note='Takeaway, dine-in and delivery all run from the same counter.'),
        analytics([('Bills today', '214'), ('Sales today', 'Rs 286,900'), ('Average bill', 'Rs 1,341'), ('Card payments', '38%')], HOURS_FOOD,
                  [('Zinger Burger', 100, '64,350'), ('Chicken Tikka Pizza (M)', 78, '49,020'), ('Loaded Fries', 52, '31,500'), ('Cappuccino', 41, '24,780'), ('Beef Smash Burger', 33, '19,750')]),
    ],
    captions=[('Quick orders', 'Takeaway, dine-in or delivery. Dishes go to the kitchen.'), ('Kitchen tickets', 'Kitchen and bar each get their own slip.'),
              ('Tables', 'Free and busy tables, on every counter.'), ('Best sellers', 'What sells, and your busiest hours.')])

SHOPS['supermarket-pos'] = dict(
    name='Supermarket', title='Supermarket software', tagline='Barcode billing  ·  Items by weight  ·  Many counters  ·  Expiry',
    shop='City Mart Supermarket',
    counter=dict(search='Scan a barcode, or search by name or code',
        cats=[('Grocery', 842), ('Dairy', 96), ('Fruit & vegetables', 64), ('Beverages', 188), ('Snacks', 231), ('Household', 304)],
        tiles=[['Dalda Cooking Oil 1 L', '🫗', '560', None, '64 in stock', '×2'], ['Basmati rice, loose', '🍚', '450', 'kg', '96 kg', '×2.5 kg'], ['Milkpak 1 L', '🥛', '290', None, '48 in stock', '×2'],
               ['Tomatoes', '🍅', '180', 'kg', '38 kg', '×1.2 kg'], ['Lays Masala 50 g', '🍟', '100', None, '120 in stock', '×3'], ['Surf Excel 1 kg', '🧺', '720', None, 'Only 3 left', '×1'],
               ['Tapal Danedar 190 g', '🍵', '470', None, '26 in stock'], ['Eggs, dozen', '🥚', '360', None, '14 in stock'], ['Nestlé Water 1.5 L', '💧', '110', None, '80 in stock'], ['Colgate 150 g', '🪥', '340', None, '22 in stock']],
        bill='Bill #10442', billSub='12 items · started 6:51 pm', cust='Walk-in customer · add for points',
        lines=[('Dalda Cooking Oil 1 L', '🫗', 'Rs 560', '2', '1,120'), ('Basmati rice, loose', '🍚', 'Weighed · Rs 450 / kg', '2.500 kg', '1,125'), ('Tomatoes', '🍅', 'Weighed · Rs 180 / kg', '1.200 kg', '216'),
               ('Milkpak 1 L', '🥛', 'Rs 290', '2', '580'), ('Lays Masala 50 g', '🍟', 'Rs 100', '3', '300'), ('Surf Excel 1 kg', '🧺', 'Rs 720', '1', '720')],
        acts=ACTS, subtotal='4,061', total='4,061', where='Counter C3 · Shift open since 9:00 am'),
    screens=[
        dict(kind='table', on='Sales', title='Counters today', sub='Every counter\'s bills, cash and cashier in one place.',
             stats=[('Bills today', '1,284'), ('Sales today', 'Rs 2,146,300'), ('Counters', '6'), ('Average bill', 'Rs 1,672')],
             head=['Counter', 'Cashier', 'Bills', 'Cash', 'Card / wallet', 'Status'], nums=(2, 3, 4),
             rows=[['Counter C1', 'Ali', '248', 'Rs 268,400', 'Rs 139,200', '<span class="tag g">Online</span>'], ['Counter C2', 'Sana', '231', 'Rs 241,900', 'Rs 152,600', '<span class="tag g">Online</span>'],
                   ['Counter C3', 'Usman', '219', 'Rs 229,100', 'Rs 118,700', '<span class="tag g">Online</span>'], ['Counter C4', 'Hira', '204', 'Rs 214,800', 'Rs 101,300', '<span class="tag a">Billing offline, will sync</span>'],
                   ['Counter C5', 'Bilal', '196', 'Rs 198,600', 'Rs 96,400', '<span class="tag g">Online</span>']]),
        labels([('Basmati rice, loose', 0), ('Dalda Cooking Oil 1 L', 24), ('Milkpak 1 L', 48), ('Lays Masala 50 g', 60)][1:],
               [('Dalda Cooking Oil 1 L', 'Grocery', '8961000231', '560'), ('Milkpak 1 L', 'Dairy', '8961000117', '290'), ('Lays Masala 50 g', 'Snacks', '8964000416', '100'), ('Surf Excel 1 kg', 'Household', '8961000588', '720')]),
        expiring([('Yogurt 500 g', 'YG1212', 'Nestlé', '6', 'Expired 15 Dec'), ('Bread, large', 'BR1716', 'Dawn Bread', '12', '19 Dec 2026'), ('Cheese slices', 'CS0911', 'Adams', '9', '28 Dec 2026'),
                  ('Ketchup 800 g', 'KT0507', 'National', '14', '9 Jan 2027'), ('Cornflakes 500 g', 'CF2208', 'Fauji', '10', '13 Jan 2027')]),
    ],
    captions=[('Barcode billing', 'Scan packed items. Weigh loose ones by the kg.'), ('Every counter', "Each counter's bills, cash and cashier."),
              ('Barcode labels', 'Print price labels for new stock.'), ('Expiry', 'See what expires soon. Expired items are refused.')])

SHOPS['kiryana-store-pos'] = dict(
    name='Kiryana store', title='Kiryana store software', tagline='Quick billing  ·  Loose items by kg  ·  Udhaar  ·  Stock',
    shop='Bismillah Kiryana Store',
    counter=dict(search='Scan a barcode, or search by name',
        cats=[('Flour & rice', 38), ('Pulses', 24), ('Oil & ghee', 31), ('Spices', 57), ('Tea & sugar', 19), ('Snacks', 64)],
        tiles=[['Atta, loose', '🌾', '120', 'kg', '180 kg', '×5 kg'], ['Sugar, loose', '🍚', '150', 'kg', '212.5 kg', '×2 kg'], ['Daal Chana, loose', '🫘', '320', 'kg', '46 kg', '×1 kg'],
               ['Dalda Ghee 1 kg', '🫗', '590', None, '28 in stock', '×1'], ['Tapal Danedar 190 g', '🍵', '470', None, '26 in stock', '×1'], ['Shan Biryani Masala', '🌶️', '150', None, '40 in stock'],
               ['National Salt 800 g', '🧂', '75', None, '50 in stock'], ['Eggs, dozen', '🥚', '360', None, '14 in stock'], ['Lifebuoy Soap', '🧼', '140', None, 'Only 4 left'], ['Rooh Afza 800 ml', '🍷', '520', None, 'Out of stock']],
        bill='Bill #3381', billSub='6 items · started 10:05 am', cust='Asif (House 14) · udhaar Rs 3,250', custBtn='Change',
        lines=[('Atta, loose', '🌾', 'Weighed · Rs 120 / kg', '5.000 kg', '600'), ('Sugar, loose', '🍚', 'Weighed · Rs 150 / kg', '2.000 kg', '300'), ('Daal Chana, loose', '🫘', 'Weighed · Rs 320 / kg', '1.000 kg', '320'),
               ('Dalda Ghee 1 kg', '🫗', 'Rs 590', '1', '590'), ('Tapal Danedar 190 g', '🍵', 'Rs 470', '1', '470')],
        acts=ACTS, subtotal='2,280', total='2,280', go='Put Rs 2,280 on udhaar', pays=['Udhaar', 'Cash', 'Card', 'Wallet'], where='Counter C1 · Shift open since 8:30 am', user=('Muneeb', 'Owner')),
    screens=[
        ledger([('Customers on udhaar', '46'), ('Customers owe you', 'Rs 184,620'), ('Paid back this month', 'Rs 96,400'), ('You owe suppliers', 'Rs 92,300')],
               [['Asif (House 14)', 'Customer', '0300 1112233', 'Rs 10,000', 'Owes you Rs 5,530'], ['Nasreen Bibi', 'Customer', '0312 4455667', 'Rs 8,000', 'Owes you Rs 6,940'],
                ['Tariq Kiryana Supply', 'Supplier', '042 3711 0045', '', 'You owe Rs 62,300'], ['Hafiz Sahib', 'Customer', '0333 9988776', 'Rs 15,000', 'Owes you Rs 2,100']]),
        purchase('Tariq Kiryana Supply', [['Atta (50 kg bag)', '4', '5,600.00', '0', '120 / kg', '22,400'], ['Sugar (50 kg bag)', '2', '7,000.00', '1', '150 / kg', '13,860'],
                                          ['Dalda Ghee 1 kg', '24', '548.00', '2', '590', '12,889'], ['Tapal Danedar 190 g', '36', '430.00', '0', '470', '15,480']], '64,629'),
        expiring([('Bread, small', 'BR1514', 'Dawn Bread', '8', 'Expired 16 Dec'), ('Yogurt 250 g', 'YG1219', 'Nestlé', '10', '21 Dec 2026'), ('Biscuits family pack', 'BS0703', 'Peek Freans', '12', '7 Jan 2027'),
                  ('Ketchup 300 g', 'KT0811', 'National', '6', '11 Jan 2027')]),
    ],
    captions=[('Quick billing', 'Loose atta, sugar and daal by the kg.'), ('Udhaar', "Each customer's limit and balance."),
              ('Purchases', 'Stock goes up, the supplier\'s account too.'), ('Expiry', 'Sell near-expiry items first.')])

SHOPS['hardware-store-pos'] = dict(
    name='Hardware store', title='Hardware store software', tagline='Many items  ·  By piece or kg  ·  Contractor udhaar  ·  Labels',
    shop='Faisal Hardware & Sanitary',
    counter=dict(search='Scan a barcode, or search by name or code',
        cats=[('Tools', 186), ('Electrical', 312), ('Plumbing', 244), ('Paint', 96), ('Fasteners', 158), ('Building material', 41)],
        tiles=[['Wall nails 3", loose', '🔩', '420', 'kg', '64 kg', '×2 kg'], ['PVC pipe ½" (20 ft)', '🧪', '780', None, '48 in stock', '×6'], ['Ball valve ½"', '🚰', '650', None, '36 in stock', '×4'],
               ['Switch (1-gang)', '🔌', '180', None, '220 in stock', '×10'], ['Wire 1.5 mm (90 m)', '🧵', '6,400', None, 'Only 3 left'], ['Hammer 500 g', '🔨', '950', None, '14 in stock'],
               ['Drill bit set', '🛠️', '1,850', None, '9 in stock'], ['Emulsion paint 4 L', '🎨', '3,600', None, '22 in stock', '×2'], ['Teflon tape', '🧻', '60', None, '140 in stock'], ['Screws 1", loose', '🔩', '560', 'kg', '28 kg']],
        bill='Bill #5120', billSub='24 items · started 11:40 am', cust='Rashid Contractor · udhaar Rs 41,200', custBtn='Change',
        lines=[('PVC pipe ½" (20 ft)', '🧪', 'Rs 780', '6', '4,680'), ('Ball valve ½"', '🚰', 'Rs 650', '4', '2,600'), ('Wall nails 3", loose', '🔩', 'Weighed · Rs 420 / kg', '2.000 kg', '840'),
               ('Switch (1-gang)', '🔌', 'Rs 180', '10', '1,800'), ('Emulsion paint 4 L', '🎨', 'Rs 3,600', '2', '7,200')],
        acts=ACTS, subtotal='17,120', total='16,620', extra='Discount Rs 500', go='Pay Rs 16,620 and print', where='Counter C1 · Shift open since 9:30 am'),
    screens=[
        ledger([('Contractors on udhaar', '18'), ('They owe you', 'Rs 612,400'), ('Paid back this month', 'Rs 284,000'), ('You owe suppliers', 'Rs 348,900')],
               [['Rashid Contractor', 'Customer', '0300 7788990', 'Rs 100,000', 'Owes you Rs 57,820'], ['Al-Noor Builders', 'Customer', '0321 4433221', 'Rs 150,000', 'Owes you Rs 96,500'],
                ['Pak Pipes Traders', 'Supplier', '042 3765 1200', '', 'You owe Rs 184,000'], ['Imran Electric Co.', 'Supplier', '042 3722 8811', '', 'You owe Rs 164,900']]),
        purchase('Pak Pipes Traders', [['PVC pipe ½" (20 ft)', '120', '640.00', '3', '780', '74,496'], ['Ball valve ½"', '60', '520.00', '2', '650', '30,576'],
                                       ['Teflon tape', '200', '42.00', '0', '60', '8,400'], ['Elbow ½"', '300', '35.00', '0', '50', '10,500']], '123,972'),
        labels([('PVC pipe ½" (20 ft)', 0), ('Ball valve ½"', 60), ('Elbow ½"', 100), ('Teflon tape', 50)][1:],
               [('Ball valve ½"', 'Plumbing', '2100000412', '650'), ('Elbow ½"', 'Plumbing', '2100000429', '50'), ('Teflon tape', 'Plumbing', '2100000436', '60'), ('Switch (1-gang)', 'Electrical', '2100000511', '180')]),
    ],
    captions=[('Fast billing', 'Hundreds of items by piece, loose ones by kg.'), ('Contractor udhaar', 'Limits and balances for every contractor.'),
              ('Purchases', 'Stock goes up, the supplier\'s account too.'), ('Barcode labels', 'Label small parts so they scan at the counter.')])

SHOPS['bakery-pos'] = dict(
    name='Bakery', title='Bakery & sweets software', tagline='By kg or piece  ·  Expiry  ·  Labels  ·  Best sellers',
    shop='Shahi Sweets & Bakers',
    counter=dict(search='Scan a barcode, or search by name',
        cats=[('Cakes', 24), ('Pastries', 18), ('Bread & buns', 12), ('Cookies & biscuits', 31), ('Sweets (by kg)', 28), ('Namkeen', 16)],
        tiles=[['Gulab Jamun', '🍡', '1,200', 'kg', '18 kg', '×1 kg'], ['Barfi (mixed)', '🍬', '1,600', 'kg', '12 kg', '×0.5 kg'], ['Chocolate Cake 2 lb', '🎂', '2,400', None, '6 in stock', '×1'],
               ['Chicken Patties', '🥟', '120', None, '40 in stock', '×6'], ['Cream Roll', '🥐', '90', None, '36 in stock'], ['Fruit Cake', '🍰', '850', None, '9 in stock'],
               ['Nimko Mix', '🥜', '1,100', 'kg', '14 kg', '×0.5 kg'], ['Bread, large', '🍞', '230', None, 'Expires today'], ['Rusk 400 g', '🍪', '380', None, '22 in stock'], ['Pineapple Pastry', '🧁', '180', None, 'Only 4 left']],
        bill='Bill #6702', billSub='7 items · started 5:20 pm', cust='Walk-in customer · add for udhaar',
        lines=[('Gulab Jamun', '🍡', 'Weighed · Rs 1,200 / kg', '1.000 kg', '1,200'), ('Barfi (mixed)', '🍬', 'Weighed · Rs 1,600 / kg', '0.500 kg', '800'), ('Chocolate Cake 2 lb', '🎂', 'Rs 2,400', '1', '2,400'),
               ('Chicken Patties', '🥟', 'Rs 120', '6', '720'), ('Nimko Mix', '🥜', 'Weighed · Rs 1,100 / kg', '0.500 kg', '550')],
        acts=ACTS, subtotal='5,670', total='5,670', where='Counter C1 · Shift open since 8:00 am'),
    screens=[
        expiring([('Bread, large', 'BR1716', 'Own bakery', '7', 'Expired 16 Dec'), ('Cream Roll', 'CR1717', 'Own bakery', '14', '18 Dec 2026'), ('Chicken Patties', 'CP1717', 'Own bakery', '20', '18 Dec 2026'),
                  ('Fruit Cake', 'FC1714', 'Own bakery', '9', '24 Dec 2026'), ('Rusk 400 g', 'RS1201', 'Own bakery', '22', '10 Jan 2027')],
                 note="Expired items are refused at the counter. Stale stock is written off with a reason, so you see what goes to waste."),
        labels([('Gulab Jamun box 1 kg', 12), ('Barfi box 500 g', 16), ('Rusk 400 g', 22)],
               [('Gulab Jamun box 1 kg', 'Sweets', '2300000118', '1,200'), ('Barfi box 500 g', 'Sweets', '2300000125', '800'), ('Rusk 400 g', 'Cookies & biscuits', '2300000231', '380'), ('Nimko Mix 500 g', 'Namkeen', '2300000309', '550')]),
        analytics([('Bills today', '486'), ('Sales today', 'Rs 312,400'), ('Sweets by kg', '62 kg'), ('Average bill', 'Rs 643')], HOURS_SHOP,
                  [('Gulab Jamun', 100, '74,400'), ('Chicken Patties', 64, '47,520'), ('Chocolate Cake 2 lb', 52, '38,400'), ('Barfi (mixed)', 44, '32,800'), ('Nimko Mix', 31, '22,550')]),
    ],
    captions=[('By kg or piece', 'Sweets and nimko by weight, cakes by piece.'), ('Expiry', 'See what goes stale. Expired items are refused.'),
              ('Labels', 'Price labels for sweet boxes and packs.'), ('Best sellers', 'What sells, and your busiest hours.')])

def wear(shop_name, slug_name, title, tagline, tiles, lines, cats, picker, ex, lab, caps, total, sub):
    return dict(name=slug_name, title=title, tagline=tagline, shop=shop_name,
        counter=dict(search='Scan a barcode, or search by name or code', cats=cats, tiles=tiles, bill='Bill #4512', billSub='4 items · started 3:10 pm',
                     cust='Walk-in customer · add for points', lines=lines, acts=ACTS, subtotal=sub, total=total, where='Counter C1 · Shift open since 11:00 am'),
        screens=[picker, ex, lab], captions=caps)

SHOPS['clothing-store-pos'] = wear('Libas Clothing', 'Clothing store', 'Clothing store software', 'Sizes & colours  ·  Exchanges  ·  Barcode tags  ·  Stock',
    [['Lawn 3-piece suit', '👗', '4,990', None, '42 in stock', '×1'], ['Men\'s kurta', '👘', '3,490', None, '31 in stock', '×1'], ['Denim jeans', '👖', '2,990', None, '58 in stock'],
     ['Polo shirt', '👕', '1,890', None, '64 in stock', '×2'], ['Kids frock', '👚', '1,650', None, '22 in stock'], ['Shalwar kameez (men)', '🥻', '4,250', None, 'Only 3 left'],
     ['Leather belt', '🪢', '1,290', None, '18 in stock'], ['Dupatta (chiffon)', '🧣', '1,450', None, '26 in stock'], ['Cotton socks (3)', '🧦', '650', None, '40 in stock'], ['Denim jacket', '🧥', '5,990', None, 'Out of stock']],
    [('Lawn 3-piece suit', '👗', 'Size M · Maroon', '1', '4,990'), ("Men's kurta", '👘', 'Size L · White', '1', '3,490'), ('Polo shirt', '👕', 'Size M · Navy', '2', '3,780')],
    [('Men', 214), ('Women', 386), ('Kids', 142), ('Shalwar kameez', 96), ('Western', 128), ('Accessories', 64)],
    dict(kind='sizes', sub='One product, every size and colour, each with its own stock and barcode.', emo='👕', item='Polo shirt', itemSub='Rs 1,890 · cotton pique',
         sizes=['S', 'M', 'L', 'XL', 'XXL'], rows=[('Navy', [4, 'SEL', 9, 6, 2]), ('White', [3, 7, 11, 5, 0]), ('Black', [0, 6, 8, 4, 1]), ('Maroon', [2, 5, 0, 3, 0])], selQty=8, selName='M · Navy',
         note='Sold-out sizes show a dash. The bill and the receipt show the size and colour.'),
    exchange('Polo shirt · Navy', 'Size M', 'Size L', '1,890'),
    labels([('Polo shirt · Navy · S–XXL', 29), ('Denim jeans · 30–36', 40), ('Lawn 3-piece suit', 12)],
           [('Polo shirt', 'Navy · M', '2400001125', '1,890'), ('Polo shirt', 'Navy · L', '2400001132', '1,890'), ('Denim jeans', 'Blue · 32', '2400002214', '2,990'), ('Lawn 3-piece suit', 'Maroon · M', '2400003105', '4,990')], '38 × 25 mm'),
    [('Fast billing', 'Every item shows its size and colour.'), ('Sizes and colours', 'Stock for each size and colour.'), ('Exchanges', 'Swap a size with a credit note and a PIN.'), ('Barcode tags', 'A tag for every size, ready to scan.')],
    '12,260', '12,260')

SHOPS['shoe-store-pos'] = wear('Step In Shoes', 'Shoe store', 'Shoe store software', 'Sizes by pair  ·  Exchanges  ·  Box tags  ·  Stock',
    [['Peshawari chappal', '🩴', '3,450', None, '36 pairs', '×1'], ['Men\'s formal shoes', '👞', '6,990', None, '24 pairs', '×1'], ['Running shoes', '👟', '5,490', None, '41 pairs'],
     ['Ladies khussa', '🥿', '2,890', None, '30 pairs', '×1'], ['Kids school shoes', '👟', '2,450', None, '28 pairs'], ['Ladies heels', '👠', '4,290', None, 'Only 2 left'],
     ['Joggers', '👟', '4,190', None, '33 pairs'], ['Sandals', '🩴', '2,190', None, '27 pairs'], ['Shoe polish', '🧴', '350', None, '40 in stock'], ['Boots', '🥾', '7,490', None, 'Out of stock']],
    [('Peshawari chappal', '🩴', 'Size 42 · Brown', '1', '3,450'), ("Men's formal shoes", '👞', 'Size 41 · Black', '1', '6,990'), ('Ladies khussa', '🥿', 'Size 38 · Golden', '1', '2,890')],
    [('Men', 186), ('Women', 204), ('Kids', 98), ('Sports', 76), ('Sandals & chappals', 112), ('Accessories', 38)],
    dict(kind='sizes', sub='One shoe, every size and colour, each with its own stock and barcode.', emo='👞', item="Men's formal shoes", itemSub='Rs 6,990 · leather',
         sizes=['39', '40', '41', '42', '43', '44'], rows=[('Black', [1, 3, 'SEL', 4, 2, 0]), ('Brown', [0, 2, 3, 3, 1, 1]), ('Tan', [1, 0, 2, 2, 0, 0])], selQty=5, selName='41 · Black',
         note='Sold-out sizes show a dash. The bill and the receipt show the size and colour.'),
    exchange("Men's formal shoes · Black", 'Size 41', 'Size 42', '6,990'),
    labels([("Men's formal shoes · 39–44", 26), ('Running shoes · 39–45', 41)],
           [("Men's formal shoes", 'Black · 41', '2500001141', '6,990'), ("Men's formal shoes", 'Black · 42', '2500001158', '6,990'), ('Running shoes', 'Grey · 42', '2500002216', '5,490'), ('Peshawari chappal', 'Brown · 42', '2500003318', '3,450')], '50 × 30 mm'),
    [('Fast billing', 'Every pair shows its size and colour.'), ('Sizes', 'Stock for each size and colour.'), ('Exchanges', 'Swap a size with a credit note and a PIN.'), ('Box tags', 'A barcode for every box.')],
    '13,330', '13,330')

SHOPS['cosmetics-store-pos'] = dict(
    name='Cosmetics store', title='Cosmetics store software', tagline='Barcode billing  ·  Expiry  ·  Labels  ·  Best sellers',
    shop='Glow Cosmetics',
    counter=dict(search='Scan a barcode, or search by name or brand',
        cats=[('Skin care', 212), ('Hair care', 138), ('Makeup', 264), ('Perfumes', 86), ('Nails', 54), ('Personal care', 120)],
        tiles=[['Face wash 100 ml', '🧴', '850', None, '34 in stock', '×1'], ['Sunblock SPF 50', '🧴', '1,650', None, '21 in stock', '×1'], ['Matte lipstick', '💄', '1,250', None, '46 in stock', '×2'],
               ['Foundation 30 ml', '🧴', '2,450', None, '18 in stock'], ['Kajal pencil', '✏️', '450', None, '60 in stock'], ['Perfume 100 ml', '🌸', '4,900', None, 'Only 2 left'],
               ['Shampoo 360 ml', '🧴', '980', None, '40 in stock'], ['Nail polish', '💅', '390', None, '72 in stock'], ['Hair serum', '💧', '1,150', None, 'Expires 6 Jan'], ['Old face cream', '🧴', '780', None, "Expired, can't sell"]],
        bill='Bill #2876', billSub='5 items · started 2:35 pm', cust='Ayesha · 0301 4445556 · 340 points', custBtn='Change',
        lines=[('Face wash 100 ml', '🧴', 'Rs 850', '1', '850'), ('Sunblock SPF 50', '🧴', 'Rs 1,650', '1', '1,650'), ('Matte lipstick', '💄', 'Rs 1,250', '2', '2,500')],
        acts=ACTS, subtotal='5,000', total='5,000', where='Counter C1 · Shift open since 11:00 am'),
    screens=[
        expiring([('Old face cream', 'FC0921', 'Beauty Hub Traders', '3', 'Expired 1 Dec'), ('Hair serum', 'HS1104', 'Beauty Hub Traders', '7', '6 Jan 2027'), ('Sunblock SPF 50', 'SB0601', 'Derma Distributors', '4', '12 Jan 2027'),
                  ('Vitamin C serum', 'VC0302', 'Derma Distributors', '5', '14 Jan 2027')]),
        labels([('Matte lipstick (6 shades)', 36), ('Nail polish (12 shades)', 48), ('Kajal pencil', 30)],
               [('Matte lipstick', 'Shade 04 Rose', '2600000412', '1,250'), ('Matte lipstick', 'Shade 07 Nude', '2600000443', '1,250'), ('Nail polish', 'Cherry red', '2600001218', '390'), ('Kajal pencil', 'Black', '2600002101', '450')], '38 × 25 mm'),
        analytics([('Bills today', '168'), ('Sales today', 'Rs 389,200'), ('Average bill', 'Rs 2,317'), ('Card payments', '46%')], HOURS_SHOP,
                  [('Matte lipstick', 100, '61,250'), ('Sunblock SPF 50', 71, '44,550'), ('Face wash 100 ml', 58, '35,700'), ('Foundation 30 ml', 49, '29,400'), ('Perfume 100 ml', 32, '19,600')]),
    ],
    captions=[('Barcode billing', 'Scan and bill, with loyalty points.'), ('Expiry', 'Near-expiry list. Expired items are refused.'),
              ('Labels', 'Shade-by-shade price labels.'), ('Best sellers', 'What sells, and your busiest hours.')])

SHOPS['auto-parts-shop-pos'] = dict(
    name='Auto parts shop', title='Auto parts shop software', tagline='Part numbers  ·  Mechanic udhaar  ·  Purchases  ·  Labels',
    shop='Madina Autos',
    counter=dict(search='Scan, or search by part name, number or car',
        cats=[('Engine', 286), ('Brakes', 142), ('Filters', 118), ('Electrical', 164), ('Oils', 48), ('Bike parts', 210)],
        tiles=[['Oil filter (Corolla)', '🛢️', '850', None, '24 in stock', '×1'], ['Engine oil 4 L 10W-40', '🛢️', '7,400', None, '16 in stock', '×1'], ['Brake pads (City)', '🛞', '3,900', None, '12 in stock', '×1'],
               ['Air filter (Mehran)', '🌀', '650', None, '30 in stock'], ['Spark plug', '⚡', '450', None, '80 in stock', '×4'], ['Bike chain set (CD70)', '⛓️', '1,850', None, '18 in stock'],
               ['Headlight bulb H4', '💡', '520', None, '40 in stock'], ['Fan belt', '➰', '1,100', None, 'Only 2 left'], ['Battery 12V 50Ah', '🔋', '22,500', None, '5 in stock'], ['Wiper blades', '🧹', '1,200', None, 'Out of stock']],
        bill='Bill #8834', billSub='7 items · started 1:15 pm', cust='Javed Mechanic · udhaar Rs 18,400', custBtn='Change',
        lines=[('Oil filter (Corolla)', '🛢️', 'Rs 850', '1', '850'), ('Engine oil 4 L 10W-40', '🛢️', 'Rs 7,400', '1', '7,400'), ('Brake pads (City)', '🛞', 'Rs 3,900', '1', '3,900'), ('Spark plug', '⚡', 'Rs 450', '4', '1,800')],
        acts=ACTS, subtotal='13,950', total='13,950', where='Counter C1 · Shift open since 10:00 am'),
    screens=[
        ledger([('Mechanics on udhaar', '22'), ('They owe you', 'Rs 286,300'), ('Paid back this month', 'Rs 142,500'), ('You owe suppliers', 'Rs 412,000')],
               [['Javed Mechanic', 'Customer', '0300 5566778', 'Rs 50,000', 'Owes you Rs 32,350'], ['Star Auto Workshop', 'Customer', '0322 1100223', 'Rs 80,000', 'Owes you Rs 61,900'],
                ['Shah Alam Parts Market', 'Supplier', '042 3767 4410', '', 'You owe Rs 248,000'], ['Karachi Auto Traders', 'Supplier', '021 3241 8800', '', 'You owe Rs 164,000']]),
        purchase('Shah Alam Parts Market', [['Oil filter (Corolla)', '40', '690.00', '2', '850', '27,048'], ['Brake pads (City)', '20', '3,250.00', '3', '3,900', '63,050'],
                                            ['Spark plug', '100', '360.00', '0', '450', '36,000'], ['Fan belt', '12', '880.00', '0', '1,100', '10,560']], '136,658'),
        labels([('Oil filter (Corolla)', 40), ('Spark plug', 100), ('Fan belt', 12)],
               [('Oil filter', 'Corolla 2015–22', '2700000415', '850'), ('Brake pads', 'Honda City', '2700001120', '3,900'), ('Spark plug', 'Mehran / Cultus', '2700002236', '450'), ('Fan belt', 'Suzuki Bolan', '2700003103', '1,100')]),
    ],
    captions=[('Fast billing', 'Find any part by name, number or car.'), ('Mechanic udhaar', 'Limits and balances for each workshop.'),
              ('Purchases', "Stock goes up, the supplier's account too."), ('Part labels', 'Label every part so it scans.')])

SHOPS['stationery-bookshop-pos'] = dict(
    name='Stationery & book shop', title='Book & stationery shop software', tagline='Barcode billing  ·  Many small items  ·  Labels  ·  School season',
    shop='Iqbal Book Depot',
    counter=dict(search='Scan the ISBN or barcode, or search by name',
        cats=[('Books', 1240), ('Notebooks', 86), ('Pens & pencils', 142), ('Art supplies', 98), ('Office items', 124), ('School items', 210)],
        tiles=[['Notebook 200 pages', '📓', '180', None, '320 in stock', '×6'], ['Ball pen (blue)', '🖊️', '30', None, '800 in stock', '×10'], ['Geometry box', '📐', '450', None, '64 in stock', '×1'],
               ['Oxford English Dictionary', '📘', '2,950', None, '12 in stock'], ['Class 9 Physics', '📗', '620', None, '86 in stock', '×1'], ['Colour pencils (24)', '🖍️', '520', None, '48 in stock'],
               ['A4 paper ream', '📄', '1,650', None, '40 in stock'], ['School bag', '🎒', '2,400', None, 'Only 3 left'], ['Glue stick', '🧴', '90', None, '150 in stock'], ['Calculator', '🧮', '1,350', None, '22 in stock']],
        bill='Bill #9921', billSub='18 items · started 4:02 pm', cust='Walk-in customer · add for udhaar',
        lines=[('Notebook 200 pages', '📓', 'Rs 180', '6', '1,080'), ('Ball pen (blue)', '🖊️', 'Rs 30', '10', '300'), ('Geometry box', '📐', 'Rs 450', '1', '450'), ('Class 9 Physics', '📗', 'Rs 620', '1', '620')],
        acts=ACTS, subtotal='2,450', total='2,450', where='Counter C2 · Shift open since 9:00 am'),
    screens=[
        labels([('Notebook 200 pages', 100), ('Geometry box', 40), ('Colour pencils (24)', 24)],
               [('Notebook 200 pages', 'School items', '2800000118', '180'), ('Geometry box', 'School items', '2800000231', '450'), ('Colour pencils (24)', 'Art supplies', '2800001109', '520'), ('Glue stick', 'Office items', '2800002208', '90')], '38 × 25 mm'),
        purchase('Urdu Bazar Wholesale', [['Notebook 200 pages', '500', '138.00', '0', '180', '69,000'], ['Ball pen (blue), box of 50', '20', '1,150.00', '2', '30 each', '22,540'],
                                          ['Geometry box', '60', '360.00', '0', '450', '21,600'], ['Class 9 Physics', '100', '510.00', '5', '620', '48,450']], '161,590'),
        analytics([('Bills today', '392'), ('Sales today', 'Rs 268,700'), ('Items sold', '2,846'), ('Average bill', 'Rs 685')], HOURS_SHOP,
                  [('Notebook 200 pages', 100, '57,600'), ('Class 9 Physics', 62, '35,960'), ('Geometry box', 48, '27,450'), ('Ball pen (blue)', 41, '23,700'), ('A4 paper ream', 33, '19,800')]),
    ],
    captions=[('Fast billing', 'Scan books and small items in seconds.'), ('Barcode labels', 'Label items that come without a barcode.'),
              ('Purchases', "Stock goes up, the supplier's account too."), ('Best sellers', 'What sells, and your busiest hours.')])
