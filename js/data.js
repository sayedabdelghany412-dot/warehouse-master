/* =====================================================================
   WAREHOUSE MASTER — Content Library
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ---------------------------------------------------------------------
   HOW TO ADD CONTENT
   - Multiple choice:  [level, topic, "Question", ["CORRECT answer", "wrong", "wrong", "wrong"], "Why (English)", "Why (Arabic)"]
     Put the CORRECT answer FIRST. Options are shuffled automatically.
   - True / False:     [level, topic, "Statement", true|false, "Why", "Arabic"]
   - Levels: 1 Trainee · 2 Operator · 3 Supervisor · 4 Manager · 5 Master
   - Topics: keys of WM.TOPICS below.
   ===================================================================== */
window.WM = window.WM || {};
(function (WM) {
  'use strict';
  const D = (WM.DATA = {});

  WM.TOPICS = {
    intro: { en: 'Introduction to Warehouse Management', ar: 'مقدمة في إدارة المستودعات' },
    receiving: { en: 'Receiving & Inbound Operations', ar: 'الاستلام والعمليات الواردة' },
    putaway: { en: 'Putaway & Storage', ar: 'الترفيف والتخزين' },
    layout: { en: 'Warehouse Layout & Space Optimization', ar: 'تخطيط المستودع واستغلال المساحة' },
    inventory: { en: 'Inventory Management', ar: 'إدارة المخزون' },
    counting: { en: 'Stocktaking & Cycle Counting', ar: 'الجرد والجرد الدوري' },
    fifo: { en: 'FIFO, FEFO & LIFO', ar: 'أساليب صرف المخزون' },
    picking: { en: 'Picking & Packing', ar: 'التجهيز والتعبئة' },
    dispatch: { en: 'Dispatch & Outbound Operations', ar: 'الشحن والعمليات الصادرة' },
    returns: { en: 'Returns Management', ar: 'إدارة المرتجعات' },
    kpi: { en: 'Warehouse KPIs & Performance', ar: 'مؤشرات أداء المستودع' },
    safety: { en: 'Warehouse Safety', ar: 'السلامة في المستودع' },
    docs: { en: 'Warehouse Documentation', ar: 'مستندات المستودع' },
    wms: { en: 'WMS & ERP Systems', ar: 'أنظمة إدارة المستودعات وتخطيط الموارد' },
    team: { en: 'Warehouse Team Management', ar: 'إدارة فريق المستودع' },
    cost: { en: 'Cost Control & Productivity', ar: 'التحكم في التكاليف والإنتاجية' },
    rca: { en: 'Root Cause Analysis & Problem Solving', ar: 'تحليل الأسباب الجذرية وحل المشكلات' },
    ecom: { en: 'E-commerce Warehouse Operations', ar: 'عمليات مستودعات التجارة الإلكترونية' },
  };

  /* ------------------------------------------------------------------
     KNOWLEDGE QUIZ — MULTIPLE CHOICE (15 per level = 75)
     ------------------------------------------------------------------ */
  D.mcq = [
    // ---------- LEVEL 1 — WAREHOUSE TRAINEE ----------
    [1, 'intro', 'What is the main purpose of a modern warehouse?', ['To store and move goods efficiently so customer demand is met', 'To keep products for as long as possible', 'To manufacture new products', 'To replace transport companies'], 'A warehouse is a flow point in the supply chain: it receives, stores, picks and dispatches goods to meet demand at the right cost — not a place to keep stock forever.', 'المستودع نقطة تدفق في سلسلة الإمداد: يستلم ويخزن ويجهز ويشحن البضائع لتلبية الطلب بأقل تكلفة، وليس مكاناً لتخزين البضاعة للأبد.'],
    [1, 'receiving', 'What does GRN stand for?', ['Goods Received Note', 'General Return Notice', 'Goods Routing Number', 'Gross Receiving Number'], 'The GRN records what was actually received (quantity and condition) against the Purchase Order. It updates stock in the system.', 'إذن الاستلام (GRN) يوثّق الكميات المستلمة فعلياً وحالتها مقارنة بأمر الشراء، ويُحدّث المخزون في النظام.'],
    [1, 'receiving', 'Before accepting a supplier delivery, the receiver should compare the goods against:', ['The Purchase Order (PO) and the delivery note', 'The sales forecast', 'Last month’s stock report', 'The customer invoice'], 'Receiving checks that what arrived matches what was ordered (PO) and what the supplier says was sent (delivery note / ASN).', 'يجب مطابقة البضاعة المستلمة مع أمر الشراء وإذن التسليم الخاص بالمورد.'],
    [1, 'putaway', 'What is “putaway”?', ['Moving received goods from the receiving area to their storage location', 'Loading goods onto trucks', 'Counting stock at the end of the year', 'Returning goods to the supplier'], 'Putaway is the step after receiving: goods are moved to a defined storage location and the location is confirmed in the system.', 'الترفيف هو نقل البضاعة المستلمة من منطقة الاستلام إلى موقع التخزين المحدد وتأكيد الموقع في النظام.'],
    [1, 'inventory', 'What does SKU stand for?', ['Stock Keeping Unit', 'Standard Key Unit', 'Storage Kit Unit', 'Supplier Knowledge Unit'], 'A SKU is a unique code for each distinct item. A T-shirt in black size M and the same T-shirt in black size L are two different SKUs.', 'رمز الصنف (SKU) كود فريد لكل صنف مختلف؛ نفس القميص بمقاسين مختلفين يعتبر صنفين.'],
    [1, 'fifo', 'What does FIFO mean?', ['First In, First Out', 'Fast In, Fast Out', 'First Item, Final Order', 'Free In, Free Out'], 'FIFO dispatches the oldest received stock first so products do not age in the warehouse.', 'الوارد أولاً يُصرف أولاً: يتم صرف أقدم مخزون مستلم أولاً.'],
    [1, 'safety', 'Where should heavy items normally be stored on a rack?', ['On the lower levels', 'On the top level', 'Anywhere there is free space', 'On top of the rack frame'], 'Heavy items on low levels keep the centre of gravity low, protect the racking and reduce the risk of injury during handling.', 'تُخزن الأصناف الثقيلة في المستويات السفلية لتقليل خطر السقوط والإصابة وحماية الأرفف.'],
    [1, 'safety', 'Fire exits and fire extinguishers must be:', ['Kept clear and accessible at all times', 'Used as temporary storage when the warehouse is busy', 'Covered to protect them from dust', 'Locked during working hours'], 'In an emergency, seconds matter. Blocking an exit or extinguisher — even for “a few minutes” — is a serious safety violation.', 'مخارج الطوارئ وطفايات الحريق يجب أن تبقى خالية ومتاحة دائماً.'],
    [1, 'picking', 'What is “picking”?', ['Selecting products from storage to fulfil customer orders', 'Receiving goods from suppliers', 'Cleaning the storage locations', 'Planning purchases'], 'Picking is usually the most labour-intensive warehouse activity, which is why it is a major focus for productivity and accuracy.', 'التجهيز (Picking) هو سحب الأصناف من مواقع التخزين لتنفيذ طلبات العملاء، وهو أكثر الأنشطة استهلاكاً للعمالة.'],
    [1, 'dispatch', 'Which document normally travels with goods leaving the warehouse to the customer?', ['Delivery note / dispatch note', 'Purchase Order', 'Goods Received Note', 'Stock count sheet'], 'The delivery note lists what is being delivered; the customer signs it as proof of delivery (POD).', 'إذن التسليم يرافق البضاعة إلى العميل ويوقّع عليه العميل كإثبات استلام.'],
    [1, 'docs', 'A Purchase Order (PO) is issued by:', ['The buyer to the supplier', 'The supplier to the buyer', 'The carrier to the warehouse', 'The warehouse to the customer'], 'The PO is the buyer’s official order to the supplier: items, quantities, prices and delivery date. Receiving checks deliveries against it.', 'أمر الشراء يصدر من المشتري إلى المورد ويحدد الأصناف والكميات والأسعار وموعد التسليم.'],
    [1, 'counting', 'What is stocktaking?', ['Physically counting inventory and comparing it with system records', 'Ordering new stock from suppliers', 'Selling old stock at a discount', 'Moving stock between shelves'], 'Stocktaking verifies that the physical stock matches the system. Differences must be investigated before adjusting.', 'الجرد هو العد الفعلي للمخزون ومقارنته بسجلات النظام، ويجب التحقيق في الفروقات قبل التسوية.'],
    [1, 'layout', 'Which area is used to place goods temporarily before loading them onto trucks?', ['Dispatch (staging / marshalling) area', 'Quarantine area', 'Receiving office', 'Bulk reserve area'], 'Staging lets the team check and sequence orders by truck and route before loading, which reduces loading errors.', 'منطقة التجميع قبل الشحن تُستخدم لتجهيز الطلبات وترتيبها حسب الشاحنة والمسار قبل التحميل.'],
    [1, 'returns', 'What should happen first when a customer return arrives?', ['Inspect it and register it against a return authorisation (RMA)', 'Put it straight back into pickable stock', 'Throw it away', 'Send it back to the customer'], 'Returns must be identified, inspected and graded before any stock decision, otherwise damaged or wrong items get re-sold.', 'يجب فحص المرتجع وتسجيله على رقم تفويض الإرجاع قبل اتخاذ أي قرار بشأنه.'],
    [1, 'wms', 'What does WMS stand for?', ['Warehouse Management System', 'Wholesale Marketing System', 'Warehouse Monitoring Sensor', 'Work Measurement Standard'], 'A WMS controls locations, stock movements, tasks and inventory inside the warehouse; ERP manages the wider business (finance, purchasing, sales).', 'نظام إدارة المستودعات (WMS) يتحكم في المواقع وحركات المخزون والمهام داخل المستودع.'],

    // ---------- LEVEL 2 — WAREHOUSE OPERATOR ----------
    [2, 'fifo', 'What does FEFO mean?', ['First Expired, First Out', 'First Entered, Final Out', 'Fast Expiry, Fast Order', 'First Edition, First Order'], 'FEFO dispatches the stock with the nearest expiry date first, regardless of when it was received. It is essential for food, pharma and cosmetics.', 'الأقرب انتهاءً يُصرف أولاً: يُصرف المخزون الأقرب لتاريخ الانتهاء بغض النظر عن تاريخ استلامه.'],
    [2, 'fifo', 'For which product is FEFO most important?', ['Fresh dairy products', 'Steel bolts', 'Office chairs', 'Ceramic tiles'], 'Products with a limited shelf life need expiry-based rotation. Non-perishables usually follow FIFO.', 'المنتجات ذات الصلاحية المحدودة مثل الألبان تحتاج الصرف حسب تاريخ الانتهاء.'],
    [2, 'fifo', 'Lot A was received on 1 March (expires 30 Sept). Lot B was received on 10 March (expires 15 July). Using FEFO, which lot do you pick first?', ['Lot B', 'Lot A', 'Either lot', 'Half from each lot'], 'FEFO follows the expiry date, not the receiving date. Lot B expires first, so it goes first — even though it arrived later.', 'في FEFO العبرة بتاريخ الانتهاء وليس تاريخ الاستلام؛ اللوت B ينتهي أولاً فيُصرف أولاً.'],
    [2, 'picking', 'Which picking method collects items for several orders in one trip and sorts them afterwards?', ['Batch picking', 'Discrete (single-order) picking', 'Cross-docking', 'Zone receiving'], 'Batch picking reduces travel when many small orders share the same SKUs; orders are separated at a sorting or put-wall step.', 'التجهيز المجمّع يجمع أصناف عدة طلبات في رحلة واحدة ثم تُفرز لاحقاً، مما يقلل المشي.'],
    [2, 'picking', 'A location label reads A-03-02-B. In most warehouses this identifies:', ['Aisle, rack/bay, level and position', 'The supplier code', 'The product expiry date', 'The picker’s ID number'], 'Structured location codes let anyone (and the WMS) find a location quickly. The format must be consistent across the warehouse.', 'كود الموقع يوضح الممر ثم الرف ثم المستوى ثم الموضع، ويجب أن يكون موحداً في المستودع كله.'],
    [2, 'picking', 'Why should pickers scan both the location and the product barcode?', ['To confirm the right item is taken from the right location, reducing errors', 'To slow the process down', 'To print invoices', 'It is only needed for returns'], 'Scan confirmation catches wrong-location and wrong-SKU picks at the source, before the error reaches the customer.', 'مسح الموقع والصنف يكتشف الخطأ عند حدوثه قبل وصوله للعميل.'],
    [2, 'inventory', 'System shows 50 units; the location holds 46. Four units from a recent receipt were found in the next location. This is:', ['A location (misplacement) error', 'Theft', 'Supplier over-delivery', 'A damaged-goods write-off'], 'The stock exists but is in the wrong place. Fix: move it, and investigate why putaway was not confirmed correctly.', 'البضاعة موجودة لكن في موقع خاطئ؛ هذا خطأ تخزين وليس فقداً.'],
    [2, 'picking', 'What is the main purpose of a pack-verification station?', ['Check items, quantities and condition before sealing the parcel', 'Add marketing flyers only', 'Replace the picking process', 'Count pallets in receiving'], 'Pack verification is the last chance to catch picking errors and damage before the customer sees them.', 'محطة التحقق عند التعبئة هي آخر فرصة لاكتشاف الأخطاء والتلف قبل وصول الطرد للعميل.'],
    [2, 'picking', 'Best practice when packing fragile items:', ['Use suitable cushioning so items cannot move in the box', 'Leave empty space so the box stays light', 'Always use the largest box available', 'Tape the items directly to the box wall'], 'Items that can move will break. Use the right-size box plus protective void fill.', 'استخدم حشوات مناسبة بحيث لا يتحرك المنتج داخل الكرتونة.'],
    [2, 'receiving', 'A delivery arrives with 3 visibly crushed cartons. The best action is:', ['Note the damage on the carrier’s document, take photos and inspect the contents', 'Sign the delivery note as “received in good condition”', 'Refuse all future deliveries from this supplier', 'Put the cartons away and check them next week'], 'Damage must be recorded at the time of delivery, signed by the driver, or the claim against the carrier/supplier is lost.', 'يجب تسجيل التلف على مستند الناقل وتصويره وقت الاستلام وإلا ضاع حق المطالبة.'],
    [2, 'putaway', 'What is “directed putaway”?', ['The WMS suggests the storage location using rules (space, product type, velocity)', 'The operator chooses any free location', 'Goods are left in the receiving area', 'The supplier puts goods away'], 'System-directed putaway uses capacity and slotting rules, giving consistent, traceable locations.', 'النظام يقترح موقع التخزين بناءً على قواعد المساحة ونوع المنتج وسرعة الحركة.'],
    [2, 'inventory', 'Negative stock in the system (e.g. −5 units) usually indicates:', ['A transaction error, such as an unposted receipt or a pick recorded on the wrong SKU', 'Excellent inventory accuracy', 'Goods in transit to the customer', 'Normal system behaviour'], 'You cannot physically pick what does not exist in the system. Negative stock is always a symptom of a process or data error.', 'المخزون السالب دائماً علامة على خطأ في المعاملات مثل استلام غير مُرحّل أو صرف على صنف خاطئ.'],
    [2, 'counting', 'What is a “blind count”?', ['The counter is not shown the system quantity while counting', 'Counting in the dark', 'Counting only hidden locations', 'Estimating stock without counting'], 'Blind counts avoid bias: counters who see the expected number tend to “find” it.', 'في العد الأعمى لا يرى العدّاد كمية النظام حتى لا يتأثر بها.'],
    [2, 'dispatch', 'Why should orders be checked against the load plan / manifest before loading?', ['To make sure the right orders go on the right truck in the right sequence', 'To count the drivers', 'It is not required', 'To change the prices'], 'Load checking prevents mis-shipments and ensures the last drop is loaded first (LIFO loading for multi-drop routes).', 'مطابقة الطلبات مع خطة التحميل تضمن تحميل الطلب الصحيح على الشاحنة الصحيحة وبالترتيب الصحيح.'],
    [2, 'ecom', 'In e-commerce fulfilment, the “order cut-off time” is:', ['The latest time an order can be placed and still ship the same day', 'The time the warehouse closes permanently', 'The picker’s break time', 'The product’s expiry time'], 'Cut-off times connect customer promises to carrier collection times. Missing them breaks the delivery promise.', 'وقت الإغلاق هو آخر وقت لاستقبال الطلب ليتم شحنه في نفس اليوم.'],

    // ---------- LEVEL 3 — WAREHOUSE SUPERVISOR ----------
    [3, 'kpi', 'Which formula gives order picking accuracy?', ['Orders picked without error ÷ total orders picked × 100', 'Total orders ÷ number of staff', 'Units received ÷ units shipped', 'Number of errors × 100'], 'Accuracy is a percentage of error-free orders (or lines). Always define whether you measure by order, line or unit.', 'دقة التجهيز = الطلبات بدون أخطاء ÷ إجمالي الطلبات × 100.'],
    [3, 'kpi', 'Six pickers picked 4,800 lines in an 8-hour shift. What is the productivity per picker per hour?', ['100 lines', '80 lines', '600 lines', '120 lines'], '4,800 ÷ (6 pickers × 8 hours) = 4,800 ÷ 48 = 100 lines per picker-hour.', '4800 ÷ (6 × 8) = 100 سطر لكل عامل في الساعة.'],
    [3, 'kpi', 'Dock-to-stock time measures:', ['The time from goods arriving at the dock until they are available in a storage location', 'The time needed to load a truck', 'The time from customer order to delivery', 'Driver waiting time only'], 'Long dock-to-stock means stock exists physically but cannot be sold — and the receiving area gets congested.', 'زمن الاستلام حتى التخزين: من وصول البضاعة للرصيف حتى تصبح متاحة في موقعها.'],
    [3, 'kpi', 'An order is OTIF (On-Time In-Full) when it is:', ['Delivered on the promised date AND with the complete ordered quantity', 'Delivered quickly but partially', 'Invoiced on time', 'Picked in full regardless of delivery date'], 'OTIF combines two promises. An order that is on time but short — or complete but late — fails OTIF.', 'الطلب يحقق OTIF فقط إذا وصل في الموعد وبالكمية الكاملة معاً.'],
    [3, 'team', 'Output dropped after a new shift schedule was introduced. As supervisor, your FIRST step is:', ['Collect data and talk to the team to understand the cause', 'Issue warnings to everyone', 'Hire more people immediately', 'Wait a month and see'], 'Understand before acting: the cause may be skills mix, breaks, handovers or equipment availability in the new schedule.', 'افهم السبب أولاً بجمع البيانات والتحدث مع الفريق قبل اتخاذ أي إجراء.'],
    [3, 'team', 'What is the main purpose of a short start-of-shift huddle?', ['Share targets, priorities, safety points and yesterday’s issues', 'Replace formal training', 'Discuss salaries', 'Long-term strategy planning only'], 'A 5–10 minute huddle aligns everyone on today’s plan and safety, and surfaces problems early.', 'اجتماع بداية الوردية القصير لمشاركة الأهداف والأولويات ونقاط السلامة ومشكلات الأمس.'],
    [3, 'layout', 'ABC analysis classifies inventory mainly by:', ['Value or movement (A = highest usage/velocity)', 'Colour', 'Supplier name', 'Alphabetical product name'], 'Typically a small share of SKUs (A) creates most of the value or picks. They deserve the best locations and the most frequent counts.', 'تحليل ABC يصنف الأصناف حسب القيمة أو سرعة الحركة؛ الفئة A هي الأعلى.'],
    [3, 'putaway', 'Where should A-class (fast-moving) items ideally be slotted?', ['In the “golden zone” near dispatch, between waist and shoulder height', 'On the top levels at the back of the warehouse', 'In the quarantine area', 'Randomly across all aisles'], 'Golden-zone slotting shortens travel and reduces bending/reaching for the items picked most often.', 'الأصناف سريعة الحركة توضع في المنطقة الذهبية قرب الشحن وعلى ارتفاع بين الخصر والكتف.'],
    [3, 'counting', 'Cycle counting means:', ['Counting part of the inventory on a regular schedule instead of everything at once', 'Counting bicycles in stock', 'A full shutdown count once a year only', 'Counting only damaged items'], 'Cycle counts find and fix errors continuously while operations keep running.', 'الجرد الدوري هو عد جزء من المخزون بشكل منتظم بدلاً من عد كل شيء مرة واحدة.'],
    [3, 'team', 'Next week’s forecast volume is 30% higher. The best supervisor response is:', ['Plan labour, shifts and equipment capacity in advance', 'Wait and see what happens', 'Reduce staff to save cost', 'Stop receiving for the week'], 'Capacity planning turns a forecast into a staffing and equipment plan before the peak hits.', 'خطط للعمالة والورديات والمعدات مسبقاً بناءً على التوقعات.'],
    [3, 'rca', 'The “5 Whys” technique is used to:', ['Find the root cause by repeatedly asking “why?”', 'Count stock five times', 'Train five employees at once', 'Choose a new supplier'], 'Asking “why” several times moves you from the symptom (wrong item shipped) to the root cause (two similar SKUs slotted side by side, no scan check).', 'تقنية "لماذا 5 مرات" تنتقل من العَرَض إلى السبب الجذري.'],
    [3, 'rca', 'A fishbone (Ishikawa) diagram groups possible causes into categories such as:', ['Man, Method, Machine, Material, Measurement, Environment', 'Costs only', 'Customers only', 'Suppliers only'], 'The fishbone makes the team look at all cause categories instead of blaming the first obvious one.', 'مخطط عظمة السمكة يصنف الأسباب: الإنسان، الطريقة، الآلة، المواد، القياس، البيئة.'],
    [3, 'safety', 'A near-miss in the warehouse should be:', ['Reported and investigated to prevent a future accident', 'Ignored because nobody was hurt', 'Reported only if a manager saw it', 'Punished automatically'], 'Near-misses are free lessons. A blame-free reporting culture prevents the next accident.', 'الحادث الوشيك يجب الإبلاغ عنه والتحقيق فيه لمنع حادث حقيقي لاحقاً.'],
    [3, 'kpi', '1,940 of 2,000 counted locations were correct. What is the location accuracy?', ['97%', '94%', '99%', '60%'], '1,940 ÷ 2,000 × 100 = 97%.', '1940 ÷ 2000 × 100 = 97%.'],
    [3, 'returns', 'Returned items in good, resaleable condition should be:', ['Restocked to available inventory after inspection and a system update', 'Always scrapped', 'Left in the returns area indefinitely', 'Sent back to the supplier automatically'], 'Fast restocking of grade-A returns puts sellable stock back on sale and protects margin.', 'المرتجعات السليمة تعاد للمخزون المتاح بعد الفحص وتحديث النظام.'],

    // ---------- LEVEL 4 — WAREHOUSE MANAGER ----------
    [4, 'cost', 'In a manual warehouse, which cost is usually the LARGEST share of operating cost?', ['Labour', 'Stationery', 'Lighting', 'Security guards'], 'Labour is typically around half or more of warehouse operating cost, so productivity has the biggest cost impact.', 'العمالة عادةً تمثل نصف تكاليف التشغيل أو أكثر في المستودعات اليدوية.'],
    [4, 'layout', 'Cube utilisation measures:', ['How much of the available storage volume is actually used', 'Number of employees per cubic metre', 'Truck fuel consumption', 'The number of SKUs'], 'Floor space is only part of the picture; height is often the cheapest space a warehouse has.', 'نسبة استغلال الحجم: كم من حجم التخزين المتاح مستخدم فعلياً.'],
    [4, 'inventory', 'Inventory turnover = cost of goods sold ÷ average inventory. A turnover of 12 means:', ['Inventory is replaced about 12 times per year (roughly monthly)', 'Inventory is 12 days old', '12 SKUs were sold', 'There is a 12% loss'], 'Turnover of 12 ≈ 30 days of stock on hand (365 ÷ 12).', 'معدل دوران 12 يعني أن المخزون يتجدد حوالي 12 مرة في السنة أي تقريباً كل شهر.'],
    [4, 'cost', 'Inventory holding (carrying) cost includes:', ['Capital cost, storage, insurance, obsolescence and damage', 'Only the purchase price', 'Only transport cost', 'Only sales staff salaries'], 'Holding cost is often estimated at 20–30% of inventory value per year — excess stock is expensive.', 'تكلفة الاحتفاظ بالمخزون تشمل رأس المال والتخزين والتأمين والتقادم والتلف.'],
    [4, 'layout', '20% of SKUs generate 80% of picks. Which layout change cuts travel time the most?', ['Slot the fast movers closest to the pack/dispatch area', 'Spread the fast movers across all aisles', 'Store the fast movers on top levels', 'Arrange all SKUs alphabetically'], 'Velocity-based slotting concentrates most picks in a small, close area and can cut travel dramatically.', 'وضع الأصناف الأسرع حركة الأقرب لمنطقة التعبئة والشحن يقلل المسافة المقطوعة بشكل كبير.'],
    [4, 'counting', 'Why do many warehouses replace a single annual count with ABC-based cycle counting?', ['It improves accuracy continuously without stopping operations and counts A items more often', 'Because no counting is needed afterwards', 'Because auditors forbid annual counts', 'Because it removes the need for a WMS'], 'High-value/fast items get counted more frequently, errors are found closer to when they happen, and the root cause is easier to trace.', 'الجرد الدوري حسب ABC يحسن الدقة باستمرار دون إيقاف العمل ويعد الأصناف المهمة أكثر.'],
    [4, 'wms', 'A WMS “wave” groups orders for release mainly to:', ['Balance workload and match picking to carrier departure times', 'Delete old orders', 'Print price tags', 'Count stock'], 'Wave planning releases the right work at the right time so orders are ready when the truck is.', 'الموجات تجمع الطلبات لتوازن العمل وتربط التجهيز بمواعيد مغادرة الشاحنات.'],
    [4, 'kpi', 'Cost per order is calculated as:', ['Total warehouse operating cost ÷ orders shipped (same period)', 'Orders shipped ÷ total cost', 'Labour hours × orders', 'Revenue ÷ orders'], 'Cost per order lets you compare periods and clients fairly even when volume changes.', 'تكلفة الطلب = إجمالي تكلفة التشغيل ÷ عدد الطلبات المشحونة لنفس الفترة.'],
    [4, 'ecom', 'Fashion e-commerce has high return rates. Which practice reduces the cost impact most?', ['Fast returns processing and grading so resaleable items are back on sale quickly', 'Storing returns for months before inspection', 'Refusing all returns', 'Scrapping all returned items'], 'Fashion loses value quickly (seasons, trends). Speed of returns processing directly protects revenue.', 'سرعة معالجة المرتجعات وتصنيفها تعيد المنتجات للبيع قبل أن تفقد قيمتها الموسمية.'],
    [4, 'cost', 'Overtime is needed every day to finish orders. A manager should first:', ['Analyse workload patterns versus staffing and adjust shifts and processes', 'Keep paying overtime indefinitely', 'Cut all overtime immediately regardless of orders', 'Ask sales to reduce orders'], 'Daily overtime is a signal of a structural capacity mismatch, not a solution.', 'العمل الإضافي اليومي علامة على خلل هيكلي في الطاقة؛ حلل الأحمال وعدّل الورديات.'],
    [4, 'inventory', 'Safety stock is held to:', ['Protect against uncertainty in demand and supplier lead time', 'Replace damaged racking', 'Increase obsolete stock', 'Fill empty locations'], 'Safety stock is a buffer for variability. Too little causes stock-outs; too much ties up cash and space.', 'مخزون الأمان يحمي من عدم التأكد في الطلب ومدة التوريد.'],
    [4, 'layout', 'What is cross-docking?', ['Moving inbound goods directly to outbound with little or no storage', 'Storing goods twice', 'Forklifts crossing aisles', 'Docking trucks on both sides of the building'], 'Cross-docking reduces storage and handling; it needs accurate ASNs and tight inbound/outbound timing.', 'الشحن المباشر: نقل البضاعة الواردة مباشرة للشحن دون تخزين أو بتخزين قصير جداً.'],
    [4, 'inventory', 'Dead stock (no movement for 12+ months) should be:', ['Reviewed for liquidation, return to vendor or write-off to free space and cash', 'Kept in prime pick locations', 'Ignored', 'Counted every day'], 'Dead stock consumes space, labour and capital. Act on it with finance and commercial teams.', 'المخزون الراكد يستهلك المساحة ورأس المال؛ يجب تصفيته أو إرجاعه أو شطبه.'],
    [4, 'team', 'Engineered labour standards (e.g. expected lines/hour for each task) help managers to:', ['Measure productivity fairly and plan staffing accurately', 'Replace safety rules', 'Set product selling prices', 'Remove the need for training'], 'Standards turn workload forecasts into required hours and allow fair, data-based performance conversations.', 'معايير العمل تساعد على قياس الإنتاجية بعدالة وتخطيط العمالة بدقة.'],
    [4, 'kpi', 'A “perfect order” is one that is:', ['On time, complete, damage-free and correctly documented', 'The fastest order of the day', 'The cheapest order', 'Any order with more than 10 lines'], 'Perfect order rate multiplies several quality dimensions, so it is a strict and honest customer-view KPI.', 'الطلب المثالي: في الموعد، كامل، دون تلف، وبمستندات صحيحة.'],

    // ---------- LEVEL 5 — WAREHOUSE MASTER ----------
    [5, 'rca', 'A Business Continuity Plan (BCP) for a warehouse should primarily define:', ['How critical operations continue or recover during disruptions (power, IT, fire, staff shortage)', 'The annual marketing plan', 'Employee holiday dates', 'Product pricing'], 'A BCP identifies critical processes, risks, backup resources, responsibilities and recovery times — and is tested with drills.', 'خطة استمرارية الأعمال تحدد كيف تستمر العمليات الحرجة أو تتعافى أثناء الأزمات.'],
    [5, 'wms', 'The WMS goes down during peak. The BEST prepared response is:', ['Switch to pre-defined manual procedures with controlled paperwork, then reconcile in the system after recovery', 'Stop all operations until IT fixes it', 'Let staff pick from memory without records', 'Ship everything without documents'], 'A tested manual fallback keeps priority orders moving while protecting traceability for later reconciliation.', 'إجراءات يدوية معدّة مسبقاً بمستندات مضبوطة ثم مطابقة النظام بعد عودته.'],
    [5, 'layout', 'When should a company seriously consider automation (e.g. AS/RS, shuttles)?', ['When volumes are high and stable, labour is costly or scarce, and the business case shows acceptable payback', 'Whenever a competitor automates', 'When volumes are very low and unpredictable', 'Never — automation always fails'], 'Automation is a capital decision: it needs volume, stable processes and a positive business case.', 'الأتمتة قرار استثماري يحتاج أحجاماً مستقرة وعالية وتكلفة عمالة مرتفعة ودراسة جدوى إيجابية.'],
    [5, 'inventory', 'Multi-echelon inventory optimisation aims to:', ['Set stock levels across the whole network (central DC and regional sites) together', 'Count stock several times', 'Store items at several heights', 'Stop replenishment to stores'], 'Optimising each site separately often duplicates safety stock; network-level planning reduces total inventory for the same service.', 'تحسين المخزون على مستوى الشبكة بالكامل بدلاً من كل موقع منفرداً.'],
    [5, 'cost', 'Activity-Based Costing (ABC costing) in a warehouse allocates costs:', ['According to the activities each customer or product actually consumes', 'Equally to all customers', 'By sales value only', 'Randomly'], 'A client with many small orders and returns costs more to serve than one with full pallets — ABC costing makes this visible for pricing decisions.', 'التكلفة على أساس النشاط توزع التكاليف حسب الأنشطة التي يستهلكها كل عميل أو منتج فعلياً.'],
    [5, 'kpi', 'Pick productivity rose 15%, but picking accuracy fell from 99.6% to 98.1%. The best conclusion is:', ['The gain may be false — errors create returns, re-deliveries and lost customers; balance speed and quality targets', 'Excellent result — push for even more speed', 'Accuracy does not matter in e-commerce', 'Remove the accuracy KPI'], 'Every error costs far more than the seconds saved. KPIs must be managed as a balanced set.', 'زيادة السرعة مع انخفاض الدقة مكسب زائف؛ يجب الموازنة بين السرعة والجودة.'],
    [5, 'ecom', 'Before a major peak (e.g. White Friday), what is MOST critical?', ['Capacity planning: volume forecast, temp labour hired and trained early, fast movers re-slotted, carrier capacity agreed', 'Start hiring on the first day of peak', 'Reduce staff to save cost', 'Change the WMS the week before peak'], 'Peaks are won weeks before they start. Changes to systems right before peak add risk.', 'الاستعداد للمواسم يبدأ قبلها بأسابيع: توقع الأحجام، توظيف وتدريب مبكر، إعادة ترتيب المواقع، والاتفاق مع شركات الشحن.'],
    [5, 'team', 'Annual labour turnover in your warehouse is 45%. The strategic approach is:', ['Analyse exit reasons and improve onboarding, training, recognition and working conditions', 'Keep hiring without changing anything', 'Increase targets to filter out weak staff', 'Ignore it — turnover is normal'], 'High turnover destroys productivity and accuracy through constant learning curves; fix the causes, not the symptoms.', 'معدل دوران العمالة المرتفع يدمر الإنتاجية؛ عالج الأسباب الحقيقية لترك العمل.'],
    [5, 'rca', 'A recurring mis-shipment was “fixed” three times by retraining staff. You should suspect:', ['The root cause is in the process or system design (e.g. look-alike SKUs side by side, no scan check)', 'The staff are lazy', 'The customers are wrong', 'It is purely random'], 'If retraining does not stick, the system is producing the error. Design it out (error-proofing / poka-yoke).', 'إذا لم ينجح التدريب المتكرر فالسبب غالباً في تصميم العملية أو النظام وليس الأفراد.'],
    [5, 'layout', 'For a new distribution centre design, which data is MOST essential first?', ['Order profile and SKU velocity data (lines per order, units per line, cube, growth forecast)', 'The building’s paint colour', 'The office furniture list', 'The number of parking spaces only'], 'Design follows data: order and SKU profiles decide storage systems, pick methods and dock numbers.', 'تصميم المستودع يبدأ من بيانات الطلبات وسرعة حركة الأصناف وتوقعات النمو.'],
    [5, 'inventory', 'Your DC holds 90 days of inventory while the target is 45. The strategic fix is:', ['Align purchasing quantities and safety stock with real demand together with planning, and liquidate slow movers', 'Rent another warehouse', 'Stop all purchasing for three months', 'Increase selling prices'], 'Excess inventory is created upstream (planning/purchasing). The warehouse leader brings data and drives the cross-functional fix.', 'المخزون الزائد يُصنع في التخطيط والمشتريات؛ الحل بالتنسيق معهم وتصفية الراكد.'],
    [5, 'safety', 'Which approach best builds a strong safety culture?', ['Visible leadership commitment, blame-free near-miss reporting, regular training and audits', 'Posters only', 'Punishing every incident report', 'A safety check once a year'], 'Culture is what people do when nobody is watching. Leaders shape it through consistent behaviour and open reporting.', 'ثقافة السلامة تُبنى بالتزام القيادة والإبلاغ دون لوم والتدريب والتدقيق المستمر.'],
    [5, 'dispatch', 'Carrier on-time performance has fallen to 82%. The strategic response is:', ['Use carrier scorecards and SLAs, review root causes with the carrier, and qualify alternative carriers', 'Blame the warehouse team', 'Ignore it', 'Ship earlier without telling customers'], 'Manage carriers as partners with data: measure, review, improve — and keep a backup option.', 'إدارة شركات الشحن ببطاقات أداء واتفاقيات مستوى خدمة ومراجعة الأسباب وتأهيل بدائل.'],
    [5, 'wms', 'Before go-live of a new WMS, the most important risk-reduction activity is:', ['Data cleansing, end-to-end testing with real scenarios, user training and a cut-over plan', 'Going live during peak season', 'Skipping testing to save time', 'Training IT staff only'], 'Most WMS failures come from bad master data, untested processes and untrained users — not the software itself.', 'معظم فشل أنظمة WMS سببه بيانات غير نظيفة واختبارات ناقصة ومستخدمون غير مدربين.'],
    [5, 'cost', 'Outsourcing warehousing to a 3PL makes most sense when:', ['Logistics is not a core competence, volumes fluctuate, and the 3PL offers better cost/service under clear SLAs', 'Always, regardless of cost', 'Never', 'Only when the warehouse is brand new'], 'Outsourcing transfers operations — not accountability to your customer. Strong SLAs and governance are essential.', 'التعهيد لمزود خدمات لوجستية مناسب عندما لا تكون اللوجستيات نشاطاً أساسياً مع اتفاقيات خدمة واضحة.'],
  ];

  /* ------------------------------------------------------------------
     TRUE / FALSE (21)
     ------------------------------------------------------------------ */
  D.tf = [
    [1, 'fifo', 'FIFO means the oldest stock received is dispatched first.', true, 'Correct — First In, First Out rotates stock by receiving date.', 'صحيح، يتم صرف المخزون حسب أقدم تاريخ استلام.'],
    [1, 'safety', 'It is acceptable to block a fire exit for a short time when the warehouse is busy.', false, 'Never. Emergency exits must be clear at all times — emergencies do not wait for quiet periods.', 'خطأ، مخارج الطوارئ يجب أن تبقى خالية في كل الأوقات.'],
    [1, 'receiving', 'You should sign a delivery note as “received in good condition” before checking the goods.', false, 'Check first, sign second. Once you sign “good condition”, claims for shortage or damage become very difficult.', 'خطأ، افحص أولاً ثم وقّع؛ التوقيع المسبق يُسقط حق المطالبة.'],
    [1, 'putaway', 'Every storage location should have a unique location code.', true, 'Unique codes make stock traceable and allow system-directed putaway and picking.', 'صحيح، الكود الفريد لكل موقع يجعل المخزون قابلاً للتتبع.'],
    [2, 'fifo', 'FEFO and FIFO always give the same picking result.', false, 'They differ when a later-received lot expires earlier. FEFO then picks the later-received lot first.', 'خطأ، يختلفان عندما يكون اللوت المستلم لاحقاً أقرب انتهاءً.'],
    [2, 'inventory', 'Expired products should be moved to a blocked/quarantine location so they cannot be picked.', true, 'Physical segregation plus a system block prevents expired goods from reaching customers.', 'صحيح، يجب عزلها فعلياً وحجبها في النظام.'],
    [2, 'picking', 'Batch picking is usually more efficient than single-order picking for many small orders.', true, 'Batching shares travel across orders, which is the biggest time element in picking.', 'صحيح، التجميع يوزع المشي على عدة طلبات.'],
    [2, 'safety', 'A pallet that overhangs the rack beam significantly is safe as long as it fits in the location.', false, 'Overhanging loads can fall or be struck by forklifts. Pallets must sit correctly on the beams.', 'خطأ، البالتة البارزة عن العارضة قد تسقط أو تصطدم بها الرافعة.'],
    [2, 'fifo', 'LIFO (Last In, First Out) is a good rotation method for perishable food.', false, 'LIFO leaves the oldest stock at the back to expire. Perishables need FEFO.', 'خطأ، LIFO يترك المخزون الأقدم حتى ينتهي؛ الأغذية تحتاج FEFO.'],
    [3, 'counting', 'Cycle counting can reduce the need to close the warehouse for a full annual stocktake.', true, 'With a controlled, accurate cycle-count programme, many companies (and auditors) accept it instead of a full shutdown count.', 'صحيح، برنامج جرد دوري منضبط قد يغني عن إغلاق المستودع للجرد السنوي.'],
    [3, 'kpi', 'Higher picking speed is always more important than picking accuracy.', false, 'Errors generate returns, re-deliveries and lost customers. Speed without accuracy is expensive.', 'خطأ، الأخطاء تكلف أكثر بكثير من الوقت الذي تم توفيره.'],
    [3, 'inventory', 'Inventory accuracy should be measured by SKU and location, not only by total stock value.', true, 'Positive and negative errors cancel out in value totals and hide real problems.', 'صحيح، الأخطاء الموجبة والسالبة تلغي بعضها في القيمة الإجمالية.'],
    [3, 'kpi', 'Dock-to-stock time includes the time goods wait in the receiving area before putaway.', true, 'Waiting is part of the process — and usually the biggest part to improve.', 'صحيح، وقت الانتظار جزء من الزمن ويجب تقليله.'],
    [4, 'layout', 'Cross-docking usually increases storage space requirements.', false, 'Cross-docking moves goods straight from inbound to outbound, reducing storage needs.', 'خطأ، الشحن المباشر يقلل الحاجة للتخزين.'],
    [4, 'cost', 'Labour is typically the largest operating cost in a manual warehouse.', true, 'That is why productivity, layout and process design have such a big cost impact.', 'صحيح، العمالة هي أكبر بند تكلفة في المستودعات اليدوية.'],
    [4, 'inventory', 'A high inventory turnover always means the company holds too little stock.', false, 'High turnover is usually healthy. Only if it comes with frequent stock-outs is stock too low.', 'خطأ، الدوران المرتفع غالباً صحي إلا إذا صاحبه نفاد متكرر.'],
    [4, 'putaway', 'Slotting fast movers in the golden zone reduces picker travel and bending.', true, 'Golden-zone slotting improves both productivity and ergonomics.', 'صحيح، يقلل المشي والانحناء.'],
    [5, 'rca', 'A business continuity plan should be tested through drills, not just written.', true, 'Untested plans fail on the day. Drills reveal gaps while the cost of failure is low.', 'صحيح، الخطة غير المختبرة تفشل وقت الأزمة.'],
    [5, 'wms', 'Automation removes the need for good process design.', false, 'Automating a bad process just produces errors faster. Fix the process first.', 'خطأ، أتمتة عملية سيئة تنتج الأخطاء بشكل أسرع.'],
    [5, 'counting', 'Positive and negative counting errors can cancel out in total value and hide real accuracy problems.', true, 'This is why mature warehouses report absolute (gross) variance, not only net variance.', 'صحيح، لذلك يجب قياس الفروقات المطلقة وليس الصافية فقط.'],
    [5, 'cost', 'Outsourcing to a 3PL transfers all responsibility for customer service away from the company.', false, 'The customer still holds your brand accountable. You must govern the 3PL with SLAs and reviews.', 'خطأ، العميل يحاسب علامتك التجارية؛ يجب إدارة مزود الخدمة باتفاقيات وأداء.'],
  ];

  /* ------------------------------------------------------------------
     INVENTORY DETECTIVE — cases
     qs: [question, [CORRECT, wrong...], explanation, arabic]
     ------------------------------------------------------------------ */
  D.detective = [
    {
      l: 2, t: 'inventory', title: 'Case 1 — The Size Swap',
      story: 'A cycle count in zone A of a fashion distribution centre. All three SKUs came in one delivery last week.',
      table: { head: ['SKU', 'Description', 'Location', 'System qty', 'Physical qty'], rows: [['TS-BLK-M', 'T-shirt Black size M', 'A-02-01', '120', '100'], ['TS-BLK-L', 'T-shirt Black size L', 'A-02-02', '80', '100'], ['TS-WHT-M', 'T-shirt White size M', 'A-02-03', '60', '60']] },
      log: ['GRN-5521 posted: TS-BLK-M 120, TS-BLK-L 80 (keyed manually, no scanning)', 'Supplier ASN: TS-BLK-M 100, TS-BLK-L 100', 'No picks since the receipt'],
      qs: [
        ['Which SKUs show a discrepancy?', ['TS-BLK-M (−20) and TS-BLK-L (+20)', 'Only TS-BLK-M (−20)', 'Only TS-WHT-M', 'None — the total quantity is correct'], 'Compare per SKU: M is 20 short and L is 20 over. The total matches (200 = 200), which is exactly why accuracy must be checked at SKU level.', 'المقارنة على مستوى الصنف: المقاس M ناقص 20 والمقاس L زائد 20 رغم تطابق الإجمالي.'],
        ['What is the most likely root cause?', ['A receiving entry error: 20 units of size L were keyed as size M', 'Theft of 20 units of size M', 'The supplier delivered 20 units short', 'Damaged stock was written off'], 'The ASN says 100/100 but the GRN was keyed 120/80 without scanning. An equal and opposite variance points to a size-swap data-entry error.', 'الفرق المتساوي والمعاكس مع إدخال يدوي دون مسح يدل على خطأ إدخال في المقاس عند الاستلام.'],
        ['Which corrective action is correct?', ['Verify physically, post an approved adjustment between the two SKUs, and introduce barcode scanning at receiving', 'Write off 20 units of size M as lost', 'Order 20 more units of size M', 'Do nothing because the total is correct'], 'Fix the record (approved, with audit trail) AND fix the process so it cannot happen again.', 'صحح السجل بتسوية معتمدة وصحح العملية باستخدام المسح الضوئي عند الاستلام.'],
      ],
    },
    {
      l: 2, t: 'returns', title: 'Case 2 — The Missing Lipsticks',
      story: 'A count of lipstick SKU LP-204 shows a shortage. The returns team processed several customer returns this week.',
      table: { head: ['SKU', 'Location', 'System qty', 'Physical qty in location'], rows: [['LP-204 Lipstick Ruby', 'C-11-03', '500', '470']] },
      log: ['RET-889: 30 units LP-204 received as customer returns — status “restocked” in the system', 'Returns cage RTN-01: a tote with 30 units LP-204 found, not yet put away', 'Picks this week: 210 units, all scan-confirmed'],
      qs: [
        ['What is the variance for LP-204 in its pick location?', ['−30 units (−6% of system stock)', '+30 units', '−470 units', '−3%'], 'Variance = physical − system = 470 − 500 = −30 units; −30 ÷ 500 = −6%.', 'الفرق = الفعلي − النظام = 470 − 500 = −30 وحدة أي −6%.'],
        ['What is the root cause?', ['Returns were marked as restocked in the system before being physically put away', 'Pickers picked 30 extra units', 'The supplier delivered short', 'Lipsticks are too small to count accurately'], 'The system moved 30 units into the location, but the stock is still sitting in the returns cage.', 'تم تحديث النظام بإعادة 30 وحدة للموقع قبل نقلها فعلياً من قفص المرتجعات.'],
        ['What is the best corrective action?', ['Put away the 30 units and make returns “restocked” only after a scan at the destination location', 'Adjust the system down by 30 now and up again later', 'Write off the 30 units', 'Count this location every day'], 'Complete the movement physically, then change the process so the system only updates on a scan at the actual location.', 'أكمل النقل الفعلي ثم عدّل الإجراء بحيث لا يتحدث النظام إلا بعد مسح الموقع الفعلي.'],
      ],
    },
    {
      l: 3, t: 'inventory', title: 'Case 3 — The Disappearing Headphones',
      story: 'High-value wireless headphones are stored on open shelving near the dispatch doors. This is the third month in a row with a shortage.',
      table: { head: ['Month', 'System qty', 'Physical qty', 'Variance'], rows: [['August', '64', '62', '−2'], ['September', '51', '48', '−3'], ['October', '40', '36', '−4']] },
      log: ['No unposted receipts or returns found', 'Recount by a second counter confirmed 36 units', 'The location is accessible to all staff and visiting drivers', 'No CCTV covers this aisle'],
      qs: [
        ['What pattern do the data show?', ['A repeated and growing shortage of a high-value item', 'A one-off counting mistake', 'Random positive and negative errors', 'Overstock'], 'Three consecutive losses (−2, −3, −4) on the same high-value item is a trend, not noise.', 'خسائر متكررة ومتزايدة لنفس الصنف عالي القيمة تمثل نمطاً وليست صدفة.'],
        ['Which root cause is most likely and must be investigated?', ['Shrinkage (possible theft) caused by open, uncontrolled access', 'Supplier short shipments', 'A unit-of-measure error', 'Picking the wrong colour'], 'Transactions are clean and recounts confirm the loss. With open access and no CCTV, shrinkage is the leading hypothesis — investigate it, do not assume it against a person.', 'المعاملات سليمة والعد مؤكد، ومع الوصول المفتوح يكون الفقد هو الاحتمال الأقوى ويجب التحقيق دون اتهام.'],
        ['What is the best corrective action?', ['Move the item to a secure cage with restricted access and CCTV, count it weekly, and involve loss prevention', 'Accuse the dispatch team', 'Stop counting this item', 'Increase the selling price'], 'Control access, count high-value items more often and involve loss prevention. Never accuse individuals without evidence.', 'انقل الصنف لقفص مؤمّن بكاميرات ودخول مقيد، واجرده أسبوعياً، وأشرك إدارة منع الفاقد.'],
      ],
    },
    {
      l: 4, t: 'wms', title: 'Case 4 — The Rice Mystery',
      story: 'The system shows only 20 units of Rice 5 kg, so sales orders are being rejected — but the location is full. A new receiver posted the last receipt.',
      table: { head: ['SKU', 'Description', 'UOM in system', 'System qty', 'Physical count'], rows: [['RC-5KG', 'Rice 5 kg bag', 'EA (each bag)', '20', '200 bags (20 cartons × 10)']] },
      log: ['PO-3310 ordered 20 CS (cartons of 10 bags)', 'GRN posted: 20 EA', 'Item master: carton conversion factor is blank', 'Customer orders rejected as “no stock”'],
      qs: [
        ['How large is the discrepancy?', ['+180 bags (physical is ten times the system)', '−180 bags', '+20 bags', 'No discrepancy'], '200 − 20 = +180 bags. A physical quantity that is an exact multiple of the system quantity is a classic unit-of-measure signal.', 'الفرق +180 كيس؛ عندما يكون الفعلي مضاعفاً دقيقاً للنظام فهذه علامة خطأ في وحدة القياس.'],
        ['What is the root cause?', ['A unit-of-measure error: cartons were recorded as single bags because the carton conversion is missing in master data', 'The supplier over-delivered 180 bags', 'Customers returned 180 bags', 'Theft'], 'The PO was in cartons, the receipt in each, and the item master has no CS→EA factor. Master-data gaps create transaction errors.', 'أمر الشراء بالكرتونة والاستلام بالقطعة ولا يوجد معامل تحويل في البيانات الأساسية.'],
        ['What is the best corrective action?', ['Correct the receipt with an approved adjustment, add CS = 10 EA to the item master, and train receivers on UOM', 'Sell the extra stock quickly', 'Return 180 bags to the supplier', 'Change the physical count to 20'], 'Fix the record, the master data and the skills. Note the customer impact: bad data was rejecting real sales.', 'صحح الاستلام وأضف معامل التحويل ودرّب موظفي الاستلام؛ البيانات الخاطئة كانت ترفض مبيعات حقيقية.'],
      ],
    },
  ];

  /* ------------------------------------------------------------------
     KPI CHALLENGE (individual)
     ------------------------------------------------------------------ */
  D.kpi = [
    {
      l: 3, t: 'kpi', title: 'Fashion E-commerce DC — Weekly KPI Report',
      story: 'You are the new operations supervisor. Review last week’s report.',
      table: { head: ['KPI', 'Actual', 'Target'], rows: [['Orders shipped', '10,000', '—'], ['Orders with an error', '180', '—'], ['Order accuracy', '?', '99.5%'], ['Same-day dispatch', '97%', '95%'], ['Dock-to-stock time', '20 h', '24 h']] },
      qs: [
        ['Calculate the order accuracy.', ['98.2%', '99.5%', '1.8%', '82%'], '(10,000 − 180) ÷ 10,000 × 100 = 98.2%.', '(10000 − 180) ÷ 10000 × 100 = 98.2%.'],
        ['Which KPI is the main weakness?', ['Order accuracy (98.2% vs 99.5% target)', 'Same-day dispatch', 'Dock-to-stock time', 'Orders shipped'], 'Dispatch and dock-to-stock beat target. Accuracy misses by 1.3 points — 130 extra unhappy customers per 10,000 orders.', 'الدقة أقل من الهدف بـ 1.3 نقطة أي 130 عميلاً إضافياً غير راضٍ لكل 10000 طلب.'],
        ['What is the best first corrective action?', ['Analyse the 180 errors by type and add scan verification at picking and packing', 'Slow down all dispatch', 'Hire more drivers', 'Stop measuring accuracy'], 'Data first: the error type shows where errors are created; scanning prevents the most common ones.', 'حلل الأخطاء حسب النوع أولاً ثم أضف التحقق بالمسح عند التجهيز والتعبئة.'],
      ],
    },
    {
      l: 4, t: 'inventory', title: 'Regional DC — Annual Inventory Report',
      story: 'Finance asks why so much cash is tied up in inventory.',
      table: { head: ['Metric', 'Value'], rows: [['Cost of goods sold (year)', '12,000,000'], ['Average inventory value', '3,000,000'], ['Target inventory turnover', '8 per year'], ['Stock with no movement for 12+ months', '14% of inventory value']] },
      qs: [
        ['What is the inventory turnover?', ['4 times per year', '8 times per year', '0.25 times per year', '36 times per year'], 'Turnover = COGS ÷ average inventory = 12,000,000 ÷ 3,000,000 = 4.', 'معدل الدوران = 12,000,000 ÷ 3,000,000 = 4 مرات.'],
        ['About how many days of inventory does the DC hold?', ['About 91 days', 'About 45 days', 'About 4 days', 'About 365 days'], 'Days of inventory ≈ 365 ÷ turnover = 365 ÷ 4 ≈ 91 days. The target (8 turns) is about 46 days.', 'أيام المخزون ≈ 365 ÷ 4 ≈ 91 يوماً، والهدف حوالي 46 يوماً.'],
        ['Which action best improves turnover?', ['Clear dead and slow stock and align purchase quantities and safety stock with real demand', 'Buy larger quantities to get discounts', 'Install more racking', 'Count stock more often'], 'Turnover improves by reducing excess inventory: 14% dead stock is the first target, then stop over-buying.', 'تحسين الدوران يكون بتقليل المخزون الزائد: تصفية الراكد ثم ضبط كميات الشراء.'],
      ],
    },
    {
      l: 3, t: 'receiving', title: 'Inbound Performance — Last 4 Weeks',
      story: 'The receiving area is congested and the sales team complains that new stock “takes days” to become available.',
      table: { head: ['KPI', 'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Target'], rows: [['Trucks received per day', '12', '14', '18', '19', '—'], ['Dock-to-stock (hours)', '22', '26', '41', '52', '24'], ['Putaway backlog (pallets)', '15', '30', '95', '160', '< 30'], ['Receivers on shift', '6', '6', '6', '6', '—']] },
      qs: [
        ['What is the main problem?', ['Dock-to-stock time and putaway backlog grow as inbound volume grows', 'Too few trucks arrive', 'Receiving is too fast', 'There is no problem'], 'Both time and backlog more than double while volume rises — the process is overloaded.', 'زمن التخزين والتراكم يتضاعفان مع زيادة الوارد؛ العملية فوق طاقتها.'],
        ['What is the most likely cause?', ['Capacity: inbound volume rose about 60% while receiving staff stayed the same', 'Suppliers deliver too little', 'The WMS is too fast', 'Customers order too much'], '12 → 19 trucks per day (+58%) with the same 6 receivers. Work arrives faster than it is processed, so backlog grows.', 'الشاحنات زادت 58% بنفس عدد العمال، فتراكم العمل.'],
        ['What is the best corrective action?', ['Flex labour to inbound volume, use dock appointment scheduling and prioritise putaway of fast movers', 'Stop receiving for a week', 'Ask suppliers to stop delivering', 'Keep pallets in the receiving area permanently'], 'Match capacity to demand, smooth arrivals with appointments and put away what customers need first.', 'وازن العمالة مع الوارد ونظّم مواعيد الشاحنات وابدأ بتخزين الأصناف سريعة الحركة.'],
      ],
    },
    {
      l: 4, t: 'cost', title: 'Picking Productivity Review',
      story: 'The general manager wants picking productivity at target without adding headcount.',
      table: { head: ['Data', 'Value'], rows: [['Lines picked (shift)', '5,600'], ['Pickers', '8'], ['Hours worked per picker', '7'], ['Target', '120 lines / hour'], ['Share of picking time spent walking', '62%']] },
      qs: [
        ['What is the productivity per picker hour?', ['100 lines / hour', '120 lines / hour', '700 lines / hour', '80 lines / hour'], '5,600 ÷ (8 × 7) = 5,600 ÷ 56 = 100 lines per hour — about 17% below target.', '5600 ÷ (8 × 7) = 100 سطر في الساعة، أقل من الهدف بحوالي 17%.'],
        ['What does 62% walking time indicate?', ['Travel is the biggest waste — slotting, layout or pick method should improve', 'Pickers are very productive', 'The WMS is broken', 'More pickers are needed immediately'], 'Walking adds no value. Reducing travel is the classic lever for picking productivity.', 'المشي لا يضيف قيمة؛ تقليله هو أهم وسيلة لرفع إنتاجية التجهيز.'],
        ['Which improvement gives the biggest gain?', ['Re-slot fast movers near dispatch and use batch or zone picking to cut travel', 'Ask pickers to walk faster', 'Place SKUs randomly in every aisle', 'Reduce lighting to save cost'], 'Slotting + pick method attack travel directly and sustainably — no extra headcount needed.', 'إعادة توزيع المواقع وتغيير أسلوب التجهيز يقللان المشي بشكل مستدام.'],
      ],
    },
  ];

  /* KPI BATTLE (team) */
  D.kpiBattle = [
    {
      l: 3, t: 'dispatch', title: 'Outbound Service Report',
      story: 'Your key retail client threatens penalties if OTIF does not improve.',
      table: { head: ['KPI', 'Actual', 'Target'], rows: [['On-time delivery', '91%', '97%'], ['In-full delivery', '96%', '98%'], ['OTIF', '88%', '95%'], ['Trucks departing late', '22%', '< 5%']] },
      qs: [
        ['Which factor contributes most to the OTIF failure?', ['Late deliveries (91% on time), linked to late truck departures', 'The in-full rate', 'Orders being too small', 'Packaging quality'], 'On-time is 6 points below target vs 2 points for in-full, and 22% of trucks leave late — the timing problem dominates.', 'التأخير هو العامل الأكبر: الالتزام بالموعد أقل بـ 6 نقاط و22% من الشاحنات تغادر متأخرة.'],
        ['What is the best corrective action?', ['Analyse why trucks leave late and plan picking waves around truck departure times', 'Change carriers immediately without analysis', 'Remove the OTIF KPI', 'Ship a day earlier without telling customers'], 'Find the cause of late departures (late picking, staging, loading sequence) and synchronise work release with departure times.', 'حلل أسباب تأخر مغادرة الشاحنات واربط موجات التجهيز بمواعيد المغادرة.'],
      ],
    },
    {
      l: 4, t: 'layout', title: 'Warehouse Capacity Report',
      story: 'Operations feel “crowded” and productivity is falling.',
      table: { head: ['Metric', 'Value'], rows: [['Pallet positions', '5,000'], ['Occupied positions', '4,750'], ['Pallets stored in aisles', '35'], ['Pick productivity trend', '−12% in 3 months']] },
      qs: [
        ['What is the occupancy level?', ['95%', '85%', '4.75%', '105%'], '4,750 ÷ 5,000 = 95%.', '4750 ÷ 5000 = 95%.'],
        ['What does this situation indicate?', ['The site is above practical capacity (often ~85–90%), causing double handling, blocked aisles and lower productivity', 'The warehouse is efficient because it is full', 'Productivity has nothing to do with space', 'More SKUs should be added'], 'Above practical capacity, every move needs extra moves. Aisle storage is also a safety hazard.', 'فوق الطاقة العملية تزيد المناولة المزدوجة وتنخفض الإنتاجية والتخزين في الممرات خطر.'],
        ['What is the best action?', ['Remove dead stock, re-slot and plan overflow capacity — never store pallets in aisles', 'Store more pallets in the aisles', 'Stop all receiving', 'Ignore it until the season ends'], 'Free space first (dead stock), use it better (slotting), then add planned overflow if still needed.', 'حرر المساحة من الراكد ثم أعد التوزيع ثم خطط لمساحة إضافية عند الحاجة.'],
      ],
    },
    {
      l: 3, t: 'returns', title: 'Returns Processing Report',
      story: 'Customers complain that refunds take too long.',
      table: { head: ['Metric', 'Value'], rows: [['Returns received (month)', '4,000 units'], ['Processed within 48 h', '2,400 units'], ['Target', '90% within 48 h'], ['Current backlog', '1,600 units']] },
      qs: [
        ['What percentage was processed within 48 hours?', ['60%', '90%', '40%', '2.4%'], '2,400 ÷ 4,000 = 60% — 30 points below target.', '2400 ÷ 4000 = 60%.'],
        ['Why does slow returns processing cost money?', ['Resaleable stock cannot be sold, refunds are delayed and customer trust drops', 'It does not cost anything', 'It only affects the supplier', 'It improves stock accuracy'], 'Returns are inventory waiting to be sold again — and an unhappy customer waiting for money.', 'المرتجعات مخزون ينتظر البيع وعميل ينتظر استرداد أمواله.'],
      ],
    },
    {
      l: 4, t: 'cost', title: 'Cost per Order Comparison',
      story: 'The finance director asks why cost per order is rising.',
      table: { head: ['Month', 'Total cost', 'Orders shipped', 'Cost per order'], rows: [['May', '420,000', '100,000', '4.20'], ['June', '450,000', '90,000', '?']] },
      qs: [
        ['Calculate June’s cost per order.', ['5.00', '4.20', '4.50', '0.20'], '450,000 ÷ 90,000 = 5.00 per order (+19%).', '450000 ÷ 90000 = 5.00.'],
        ['What does the trend show?', ['Costs rose while volume fell — labour and resources were not flexed to demand', 'Productivity improved', 'Orders became cheaper', 'Nothing changed'], 'Volume −10% but cost +7%: resources did not follow demand.', 'الحجم انخفض 10% والتكلفة زادت 7%: الموارد لم تتكيف مع الطلب.'],
        ['What is the best corrective action?', ['Align staffing and shifts to forecast volume and track cost per order weekly', 'Cut all training', 'Offer free shipping to increase volume without analysis', 'Stop measuring cost'], 'Flexible labour planning tied to forecasts protects cost per order when volume moves.', 'خطط العمالة بمرونة حسب التوقعات وتابع تكلفة الطلب أسبوعياً.'],
      ],
    },
  ];

  /* ------------------------------------------------------------------
     FIFO vs FEFO CASES — the correct answer is calculated automatically
     dates: YYYY-MM-DD · exp null = no expiry · status 'HOLD' = quality hold
     ------------------------------------------------------------------ */
  D.fifo = [
    { l: 1, rule: 'FIFO', product: 'Basic Cotton T-shirt (no expiry)', today: '2026-06-10', qty: 50, lots: [{ id: 'L1', loc: 'A-01-01', rec: '2026-05-02', exp: null, qty: 30 }, { id: 'L2', loc: 'A-01-02', rec: '2026-04-15', exp: null, qty: 20 }, { id: 'L3', loc: 'B-02-01', rec: '2026-06-01', exp: null, qty: 40 }], e: 'FIFO: oldest receipt first. L2 (15 Apr) then L1 (2 May) gives exactly 50.' },
    { l: 1, rule: 'FEFO', product: 'Strawberry Yoghurt Cups', today: '2026-06-10', qty: 120, lots: [{ id: 'Y1', loc: 'C-01-01', rec: '2026-06-01', exp: '2026-06-25', qty: 80 }, { id: 'Y2', loc: 'C-01-02', rec: '2026-06-05', exp: '2026-06-18', qty: 60 }, { id: 'Y3', loc: 'C-02-01', rec: '2026-06-08', exp: '2026-07-02', qty: 100 }], e: 'FEFO: earliest expiry first. Y2 (18 Jun) although received later, then Y1 (25 Jun).' },
    { l: 2, rule: 'FEFO', product: 'Orange Juice 1 L', today: '2026-06-10', qty: 100, lots: [{ id: 'J1', loc: 'C-03-01', rec: '2026-05-01', exp: '2026-06-08', qty: 50 }, { id: 'J2', loc: 'C-03-02', rec: '2026-05-20', exp: '2026-07-15', qty: 60 }, { id: 'J3', loc: 'C-04-01', rec: '2026-05-10', exp: '2026-08-01', qty: 70 }, { id: 'J4', loc: 'C-04-02', rec: '2026-06-01', exp: '2026-06-30', qty: 30 }], e: 'J1 is already expired and must be blocked. FEFO then takes J4 (30 Jun), J2 (15 Jul) and part of J3.' },
    { l: 2, rule: 'FEFO', product: 'Vitamin C Tablets', today: '2026-06-10', qty: 120, lots: [{ id: 'V1', loc: 'D-01-01', rec: '2026-01-10', exp: '2027-12-31', qty: 150 }, { id: 'V2', loc: 'D-01-02', rec: '2026-03-05', exp: '2027-03-31', qty: 150 }, { id: 'V3', loc: 'D-02-01', rec: '2026-05-20', exp: '2028-05-31', qty: 200 }], e: 'FIFO would choose V1 (oldest receipt). FEFO chooses V2 because it expires first — this is where the two rules differ.' },
    { l: 3, rule: 'FEFO', minLife: 90, product: 'Baby Formula 800 g', today: '2026-06-10', qty: 100, lots: [{ id: 'F1', loc: 'E-01-01', rec: '2026-02-01', exp: '2026-08-01', qty: 80 }, { id: 'F2', loc: 'E-01-02', rec: '2026-03-15', exp: '2026-10-15', qty: 60 }, { id: 'F3', loc: 'E-02-01', rec: '2026-05-01', exp: '2027-01-20', qty: 100 }, { id: 'F4', loc: 'E-02-02', rec: '2026-04-01', exp: '2026-09-05', qty: 40 }], e: 'The customer needs at least 90 days of shelf life. F1 (52 days) and F4 (87 days) fail the requirement. FEFO on the eligible lots: F2 then F3.' },
    { l: 3, rule: 'FIFO', product: 'USB-C Phone Chargers (no expiry)', today: '2026-06-10', qty: 75, lots: [{ id: 'C1', loc: 'F-01-01', rec: '2026-02-01', exp: null, qty: 25 }, { id: 'C2', loc: 'F-01-02', rec: '2026-01-15', exp: null, qty: 25 }, { id: 'C3', loc: 'F-02-01', rec: '2026-03-10', exp: null, qty: 50 }, { id: 'C4', loc: 'F-02-02', rec: '2026-04-02', exp: null, qty: 30 }], e: 'FIFO order: C2 (15 Jan), C1 (1 Feb), C3 (10 Mar). C4 is not needed.' },
    { l: 4, rule: 'FEFO', minLife: 180, product: 'Antibiotic Syrup (pharma)', today: '2026-06-10', qty: 300, lots: [{ id: 'M1', loc: 'P-01-01', rec: '2025-12-01', exp: '2026-11-30', qty: 200 }, { id: 'M2', loc: 'P-01-02', rec: '2026-03-01', exp: '2027-02-28', qty: 150 }, { id: 'M3', loc: 'P-02-01', rec: '2026-01-20', exp: '2026-12-20', qty: 100 }, { id: 'M4', loc: 'P-02-02', rec: '2026-05-15', exp: '2027-06-30', qty: 300 }, { id: 'M5', loc: 'P-03-01', rec: '2025-10-01', exp: '2026-06-01', qty: 40 }], e: 'Minimum 180 days required. M5 is expired, M1 has only 173 days. FEFO on eligible lots: M3 (20 Dec), M2 (28 Feb), then M4.' },
    { l: 5, rule: 'FEFO', minLife: 30, product: 'Premium Chocolate Bars', today: '2026-06-10', qty: 240, lots: [{ id: 'K1', loc: 'G-01-01', rec: '2026-03-01', exp: '2026-09-30', qty: 120, status: 'HOLD' }, { id: 'K2', loc: 'G-01-02', rec: '2026-04-10', exp: '2026-10-31', qty: 100 }, { id: 'K3', loc: 'G-02-01', rec: '2026-02-15', exp: '2026-08-31', qty: 60 }, { id: 'K4', loc: 'G-02-02', rec: '2026-05-20', exp: '2027-01-31', qty: 200 }, { id: 'K5', loc: 'G-03-01', rec: '2026-01-05', exp: '2026-06-09', qty: 30 }], e: 'K1 is on quality hold and K5 expired yesterday — neither may be picked. FEFO on the rest: K3, K2, then K4.' },
  ];

  /* ------------------------------------------------------------------
     DECISION SCENARIOS
     option: [text, points 0–100, effects {svc,acc,cost,staff,safety}, feedback]
     ------------------------------------------------------------------ */
  D.manager = [
    { l: 3, t: 'team', title: 'Peak Week Ahead', s: 'Sales confirms order volume will be 40% higher next week because of a promotion.', o: [['Plan temporary staff and training now, extend shifts, and pre-slot promotion items near dispatch', 100, { svc: 10, cost: -4, staff: 5 }, 'Proactive capacity planning protects service without burning out the team.'], ['Ask the current team to work double overtime all week', 40, { svc: 5, cost: -10, staff: -15, safety: -5 }, 'Possible short-term, but fatigue raises error and accident risk.'], ['Do nothing and handle it when it comes', 0, { svc: -20, staff: -10 }, 'Hope is not a plan — backlog and missed promises are likely.'], ['Delay orders you cannot handle without informing customers', 10, { svc: -15 }, 'Silent delays destroy customer trust.']], e: 'Capacity planning converts a forecast into labour, space and equipment plans before the peak arrives.', ar: 'تخطيط الطاقة يحوّل التوقعات إلى خطة عمالة ومساحة ومعدات قبل الذروة.' },
    { l: 4, t: 'counting', title: 'Inventory Accuracy Crisis', s: 'Location accuracy has fallen to 92% (target 99%). Customer orders are being short-shipped.', o: [['Start ABC cycle counting, root-cause every variance, and enforce scan confirmation', 100, { acc: 15, cost: -3, svc: 5 }, 'Counts find errors; root-cause analysis and scanning stop them recurring.'], ['Do a full wall-to-wall count every week', 30, { acc: 5, cost: -15, staff: -10, svc: -5 }, 'Very expensive and disruptive — it measures the problem but does not fix it.'], ['Adjust the system to match counts without investigating', 20, { acc: 3 }, 'Numbers look better temporarily; the causes remain.'], ['Hide the KPI from senior management', 0, { acc: -5, svc: -5 }, 'Unethical — and the customer still sees the short shipments.']], e: 'Accuracy improves when you fix the process that creates errors, not only the numbers.', ar: 'الدقة تتحسن بإصلاح العملية التي تسبب الأخطاء وليس بتعديل الأرقام فقط.' },
    { l: 3, t: 'safety', title: 'Forklift Near-Miss', s: 'A forklift almost hit a pedestrian at an aisle crossing. Nobody was injured.', o: [['Investigate, add pedestrian segregation, floor markings and mirrors, and retrain drivers', 100, { safety: 15, cost: -3, staff: 3 }, 'Engineering controls + training address the root cause.'], ['Give the driver a verbal warning only', 40, { safety: 3 }, 'Blaming one person ignores layout and process causes.'], ['Ignore it — nobody was hurt', 0, { safety: -15, staff: -5 }, 'The next time someone may be.'], ['Ban forklifts from the area completely', 10, { svc: -20, safety: 5 }, 'Overreaction that stops the operation instead of controlling the risk.']], e: 'Near-misses are free lessons: investigate and apply the hierarchy of controls (eliminate, engineer, administrate, PPE).', ar: 'الحادث الوشيك درس مجاني: حقق وطبق تسلسل الضوابط.' },
    { l: 4, t: 'cost', title: 'Labour Cost Over Budget', s: 'Labour cost is 15% over budget for the quarter.', o: [['Analyse productivity per process, fix bottlenecks and align shifts to demand patterns', 100, { cost: 12, svc: 2 }, 'Data-driven productivity gains reduce cost without hurting service.'], ['Cut 20% of staff immediately', 20, { cost: 10, svc: -15, staff: -15 }, 'Cost drops but service collapses and morale suffers.'], ['Ignore it — service is more important', 0, { cost: -10 }, 'Cost is part of a manager’s responsibility.'], ['Stop all training to save money', 10, { cost: 3, acc: -5, safety: -5 }, 'Saves little and increases errors and accidents.']], e: 'Cost control starts with understanding where hours go (labour standards, bottlenecks, demand patterns).', ar: 'التحكم في التكلفة يبدأ بفهم أين تذهب ساعات العمل.' },
    { l: 3, t: 'rca', title: 'Customer Complaint', s: 'Your largest customer reports three wrong deliveries this month.', o: [['Investigate each error with 5 Whys, add scan verification at packing, and share the action plan with the customer', 100, { acc: 10, svc: 8 }, 'Fixing the cause and communicating rebuilds trust.'], ['Apologise and send replacements only', 40, { svc: 3 }, 'Necessary, but without root-cause action it will happen again.'], ['Blame the courier', 0, { svc: -10 }, 'Wrong items are a warehouse error, not a transport one.'], ['Dismiss the packer involved', 10, { staff: -10 }, 'Punishment without analysis rarely fixes a system problem.']], e: 'Combine containment (replace), correction (root cause) and communication (customer update).', ar: 'اجمع بين الاحتواء والتصحيح والتواصل مع العميل.' },
    { l: 4, t: 'layout', title: 'Warehouse Almost Full', s: 'The warehouse is 95% full and seasonal stock arrives in two weeks.', o: [['Identify slow/dead stock for liquidation or relocation, improve cube use, and arrange temporary overflow only if still needed', 100, { cost: 3, svc: 5, safety: 3 }, 'Free and optimise space first, then add capacity.'], ['Store pallets in the aisles', 0, { safety: -20, svc: -5 }, 'Blocks access and creates serious safety hazards.'], ['Refuse the supplier deliveries', 10, { svc: -15 }, 'Stops sales of the new season.'], ['Rent a second warehouse long-term immediately', 30, { cost: -15 }, 'Expensive before the cheaper options are used.']], e: 'Space problems are often inventory problems. Clean up before you build or rent.', ar: 'مشاكل المساحة غالباً مشاكل مخزون؛ نظّف قبل أن تستأجر.' },
    { l: 3, t: 'team', title: 'Low Team Morale', s: 'Two team leaders resigned this month and morale is low.', o: [['Talk with the team, develop internal talent for the roles, and recognise good work', 100, { staff: 15, svc: 3 }, 'People stay where they feel heard and see a future.'], ['Increase targets to keep everyone busy', 0, { staff: -15, safety: -5 }, 'Adds pressure to an already unhappy team.'], ['Hire externally without communicating', 40, { staff: -3, cost: -5 }, 'Fills the gap but signals there is no career path inside.'], ['Wait and see', 10, { staff: -5 }, 'Low morale spreads quickly.']], e: 'Leadership, communication and growth opportunities are the strongest retention tools.', ar: 'القيادة والتواصل وفرص التطور أقوى أدوات الاحتفاظ بالموظفين.' },
    { l: 4, t: 'returns', title: 'Returns Backlog', s: '3,000 returned units have been waiting for three weeks.', o: [['Set up a dedicated returns team with grading rules and a daily target', 100, { svc: 8, cost: 3, acc: 3 }, 'Clear ownership and standards clear the backlog and keep it clear.'], ['Leave them — outbound is the priority', 20, { svc: -8, cost: -5 }, 'Stock and customer refunds remain blocked.'], ['Scrap all returns', 0, { cost: -15 }, 'Destroys value that could be resold.'], ['Restock everything without inspection', 10, { acc: -12, svc: -5 }, 'Damaged or wrong items get shipped to the next customer.']], e: 'Returns are inventory and customer experience at the same time — manage them as a process.', ar: 'المرتجعات مخزون وتجربة عميل في نفس الوقت؛ أدرها كعملية مستقلة.' },
    { l: 5, t: 'wms', title: 'Technology Investment', s: 'Your WMS vendor proposes a voice-picking upgrade.', o: [['Build a business case (costs, expected productivity and accuracy gains) and run a pilot first', 100, { cost: 3, acc: 5, svc: 3 }, 'Evidence before investment reduces risk.'], ['Buy it immediately', 30, { cost: -10 }, 'Without a business case you cannot tell if it pays back.'], ['Reject it without analysis', 30, {}, 'You may miss a real improvement opportunity.'], ['Implement it during peak season', 0, { svc: -15, staff: -10 }, 'Major change during peak is a classic failure pattern.']], e: 'Technology decisions need a business case, a pilot and a safe implementation window.', ar: 'قرارات التقنية تحتاج دراسة جدوى وتجربة مبدئية وتوقيت آمن للتطبيق.' },
    { l: 5, t: 'rca', title: 'Rising Damage Rate', s: 'The rate of damaged goods has increased to 2% of shipments.', o: [['Analyse where damage occurs (handling, storage, packing, transport), fix the root causes and train', 100, { cost: 5, acc: 5, svc: 5 }, 'Locate the damage point first — then the solution is specific.'], ['Charge all damage to the courier', 20, { svc: -5 }, 'Some damage may be packing or handling — you will not fix it.'], ['Wrap everything in triple stretch film', 30, { cost: -8 }, 'Expensive and may not address the real cause.'], ['Ignore it', 0, { cost: -8, svc: -5 }, 'Damage costs money and customers.']], e: 'Data shows where in the chain damage happens; generic fixes waste money.', ar: 'البيانات توضح أين يحدث التلف في السلسلة؛ الحلول العامة تهدر المال.' },
  ];

  D.crisis = [
    { l: 4, t: 'wms', title: 'SYSTEM FAILURE', s: '10:00 on a peak day. The WMS and all RF scanners are down. 1,200 orders are pending and IT estimates 4 hours to fix.', o: [['Activate the manual (paper) contingency procedure: print/pull priority pick lists, controlled paper records, reconcile after recovery', 100, { svc: 10, acc: -3 }, 'Business continuity in action: keep priority orders moving with traceable paperwork.'], ['Stop everything and send staff to the canteen until IT fixes it', 20, { svc: -15, cost: -5 }, 'Four hours lost on a peak day.'], ['Let staff pick from memory with no records', 0, { acc: -20, svc: -5 }, 'Creates chaos in inventory and orders.'], ['Ship orders without delivery documents', 0, { acc: -15, svc: -10 }, 'No traceability and no proof of delivery.']], e: 'A tested manual fallback is part of every warehouse BCP.', ar: 'الإجراء اليدوي البديل المختبر جزء أساسي من خطة الاستمرارية.' },
    { l: 4, t: 'safety', title: 'POWER INTERRUPTION', s: 'A full power cut. Emergency lights are on. The cold room holds chilled products at 4 °C.', o: [['Ensure people are safe first, start the generator per the BCP, keep the cold-room doors closed and log temperatures', 100, { safety: 10, svc: 5 }, 'People first, then product integrity with documented evidence.'], ['Keep driving forklifts in the dark to finish loading', 0, { safety: -25 }, 'Extremely dangerous.'], ['Send all staff home immediately and leave the cold room', 20, { svc: -10, cost: -10 }, 'Product may be lost without monitoring.'], ['Move chilled goods outside to keep working', 0, { cost: -15, svc: -10 }, 'Breaks the cold chain immediately.']], e: 'In any crisis: people → product → process, with records for quality and insurance.', ar: 'في أي أزمة: الناس أولاً ثم المنتج ثم العملية مع التوثيق.' },
    { l: 4, t: 'inventory', title: 'DELAYED DELIVERY', s: 'A supplier container is held at the port for 5 days. Stock covers only 2 days of sales.', o: [['Inform sales and customer service, allocate stock to priority customers, and check transfers or alternative supply', 100, { svc: 8 }, 'Transparent allocation and alternatives protect key customers.'], ['Promise customers normal delivery', 0, { svc: -15 }, 'Broken promises hurt more than honest updates.'], ['Stop all sales immediately', 10, { svc: -10 }, 'Unnecessary — 2 days of stock can serve priority customers.'], ['Do nothing', 0, { svc: -12 }, 'Stock-out arrives without any plan.']], e: 'Supply disruption: communicate, prioritise and look for alternatives.', ar: 'عند تعطل التوريد: تواصل ورتّب الأولويات وابحث عن بدائل.' },
    { l: 5, t: 'counting', title: 'INVENTORY DISCREPANCY', s: 'The annual count shows a 4% loss on high-value electronics.', o: [['Recount to confirm, review transactions and access logs, secure the area and involve loss prevention', 100, { acc: 10, safety: 3 }, 'Verify, investigate, then control.'], ['Write it off immediately and move on', 10, { acc: -5, cost: -5 }, 'Loses the chance to find and stop the cause.'], ['Accuse the night shift', 0, { staff: -20 }, 'Accusations without evidence destroy trust.'], ['Change the count to match the system', 0, { acc: -15 }, 'Falsifies records.']], e: 'Large variances need verification and investigation before any adjustment.', ar: 'الفروقات الكبيرة تحتاج تأكيداً وتحقيقاً قبل أي تسوية.' },
    { l: 4, t: 'team', title: 'EMPLOYEE SHORTAGE', s: 'A flu outbreak: 35% of pickers are absent today.', o: [['Prioritise orders by cut-off and customer priority, move cross-trained staff, request temps and inform customers early', 100, { svc: 8, staff: 3 }, 'Focus scarce capacity where it matters most.'], ['Make the remaining staff work 16-hour shifts', 10, { staff: -15, safety: -10 }, 'Unsafe and unsustainable.'], ['Process orders in arrival sequence and hope', 30, { svc: -8 }, 'Urgent orders may miss their cut-off.'], ['Ask sick employees to come in', 0, { staff: -10, safety: -10 }, 'Spreads illness and risks safety.']], e: 'Prioritisation, cross-training and early communication are the keys to working short-staffed.', ar: 'ترتيب الأولويات والتدريب المتعدد والتواصل المبكر مفاتيح العمل بعجز في العمالة.' },
    { l: 5, t: 'dispatch', title: 'URGENT CUSTOMER ORDER', s: 'Your biggest client asks for 800 units for tomorrow 08:00. The normal lead time is 48 hours.', o: [['Check stock and capacity, agree a realistic commitment (even partial), plan a dedicated team, confirm in writing', 100, { svc: 10, cost: -3 }, 'A reliable commitment beats an optimistic promise.'], ['Say yes without checking', 20, { svc: -10 }, 'If you fail, the relationship suffers more.'], ['Refuse immediately', 20, { svc: -8 }, 'You may be able to help partially.'], ['Take stock reserved for other customers without telling them', 10, { svc: -12 }, 'Solves one problem by creating another.']], e: 'Check feasibility before committing; communicate clearly and in writing.', ar: 'تأكد من الإمكانية قبل الالتزام وتواصل بوضوح وكتابياً.' },
    { l: 5, t: 'safety', title: 'FIRE ALARM', s: 'The fire alarm sounds during loading. Smoke is seen near the battery-charging area.', o: [['Evacuate via clear routes to the assembly point, call emergency services, do a head count — do not re-enter', 100, { safety: 20 }, 'Life safety overrides everything.'], ['Finish loading the truck first', 0, { safety: -30 }, 'Never delay evacuation.'], ['Try to fight a large fire alone', 10, { safety: -15 }, 'Only trained staff should tackle small fires, and only if safe.'], ['Go and look for the cause yourself', 0, { safety: -20 }, 'Puts you in danger.']], e: 'Follow the emergency plan: evacuate, call, count, and never re-enter.', ar: 'اتبع خطة الطوارئ: إخلاء، اتصال، عدّ الأفراد، وعدم العودة للداخل.' },
    { l: 5, t: 'rca', title: 'FLOODING', s: 'Heavy rain: water is entering through two dock doors and spreading across the floor.', o: [['Protect people and isolate electrics, move floor-level stock away, deploy barriers, and document the damage', 100, { safety: 10, cost: 5 }, 'People, power, product — then evidence for insurance.'], ['Keep working and ignore the water', 0, { safety: -20, cost: -10 }, 'Slip and electrical hazards plus stock damage.'], ['Open more doors to let the water flow out', 0, { cost: -10 }, 'Lets more water in.'], ['Move stock but do not record anything', 40, { cost: -3 }, 'Helps the stock, but insurance claims need evidence.']], e: 'A good BCP covers natural hazards too: safety first, then asset protection and records.', ar: 'خطة الاستمرارية تشمل المخاطر الطبيعية: السلامة أولاً ثم حماية الأصول والتوثيق.' },
  ];

  /* WHAT WOULD YOU DO? (classroom voting) */
  D.wwyd = [
    { l: 1, t: 'safety', title: 'Riding the Forks', s: 'You see a colleague standing on the forks of a forklift to reach a high shelf.', o: [['Stop the activity immediately, make it safe, and report it', 100, null, 'Correct — stop unsafe acts at once.'], ['Wait until they finish, then talk to them', 30, null, 'A fall can happen in seconds.'], ['Ignore it — it is their choice', 0, null, 'Everyone is responsible for safety.'], ['Take a photo to post on social media', 0, null, 'Unprofessional and does not stop the danger.']], e: 'People must never ride on forks. Use an approved work platform or proper access equipment.', ar: 'ممنوع الوقوف على شوكة الرافعة؛ استخدم منصة عمل معتمدة.' },
    { l: 2, t: 'picking', title: 'Short Pick', s: 'The location has 8 units, but the system says 20 and the order needs 12.', o: [['Pick 8, report a short-pick exception so a count is triggered, and follow the procedure for reserve stock', 100, null, 'Correct — transparency triggers the fix.'], ['Pick 4 units of a similar SKU to complete the order', 0, null, 'Sends the wrong item to the customer.'], ['Confirm 12 in the scanner anyway', 0, null, 'Makes the inventory error worse.'], ['Cancel the whole order without telling anyone', 10, null, 'The customer loses the whole order.']], e: 'Exceptions must be reported in the system — that is how inventory errors get found and corrected.', ar: 'يجب تسجيل الاستثناء في النظام حتى يتم اكتشاف الخطأ وتصحيحه.' },
    { l: 2, t: 'fifo', title: 'Shelf-Life Rule', s: 'A supermarket requires at least two-thirds of shelf life remaining. Your oldest lot has only 40% left.', o: [['Pick the next lot that meets the requirement and flag the old lot for other channels', 100, null, 'Correct — respect customer requirements and manage the old lot.'], ['Send the old lot anyway — FEFO says so', 0, null, 'FEFO always works within customer shelf-life rules.'], ['Re-label the expiry date', 0, null, 'Illegal and dangerous.'], ['Hold the whole order', 20, null, 'Unnecessary — compliant stock is available.']], e: 'Minimum Remaining Shelf Life (MRSL) rules come before simple FEFO.', ar: 'شرط الحد الأدنى للصلاحية المتبقية يأتي قبل قاعدة FEFO.' },
    { l: 2, t: 'returns', title: 'Stained Return', s: 'A returned dress arrives with make-up stains and no tags.', o: [['Grade it as non-resaleable, record the reason, and route it per policy (cleaning, outlet or write-off)', 100, null, 'Correct — grade, record and route.'], ['Restock it as new', 0, null, 'The next customer receives a damaged product.'], ['Throw it away without recording', 20, null, 'Loses the data and the stock record.'], ['Send it back to the customer', 10, null, 'Not the policy — return reasons must be processed.']], e: 'Returns grading (A/B/C) and reason codes drive the right disposition and supplier/customer feedback.', ar: 'تصنيف المرتجعات وأكواد الأسباب تحدد القرار الصحيح.' },
    { l: 3, t: 'team', title: 'Argument in the Aisle', s: 'Two experienced pickers are arguing loudly in an aisle during peak.', o: [['Separate them calmly, keep work safe, and speak to each privately to resolve it later', 100, null, 'Correct — de-escalate first, resolve privately.'], ['Shout at both of them in front of everyone', 10, null, 'Escalates the conflict.'], ['Ignore it', 0, null, 'It will affect safety and the team.'], ['Dismiss both immediately', 10, null, 'Decision without facts or process.']], e: 'De-escalate, ensure safety, then investigate and coach privately.', ar: 'هدّئ الموقف وأمّن العمل ثم تحدث مع كل منهما على انفراد.' },
    { l: 3, t: 'dispatch', title: 'Ten Minutes to Cut-Off', s: 'An urgent VIP order arrives 10 minutes before the courier cut-off. The packing area is full.', o: [['Prioritise it through an express lane with a dedicated packer, inform the courier, and keep quality checks', 100, null, 'Correct — fast but controlled.'], ['Skip the quality check to save time', 30, null, 'Speed without checks risks a wrong VIP delivery.'], ['Tell the customer it cannot ship without trying', 20, null, 'Gives up too early.'], ['Stop all other packing for this order', 10, null, 'Risks many other orders.']], e: 'Have an express process ready for priority orders — do not invent it under pressure.', ar: 'جهّز مسار طوارئ للطلبات العاجلة مسبقاً.' },
    { l: 1, t: 'receiving', title: 'Short Delivery', s: 'The supplier’s delivery note says 100 cartons. You counted 96.', o: [['Record 96 on the GRN, note the shortage on the delivery note signed by the driver, and inform purchasing', 100, null, 'Correct — record reality and evidence.'], ['Sign for 100 to save time', 0, null, 'You pay for 4 cartons you never received.'], ['Refuse the whole delivery', 30, null, 'Usually unnecessary for a small shortage.'], ['Receive 100 in the system and fix it later', 0, null, 'Creates an immediate inventory error.']], e: 'Receive what you physically count; document discrepancies with the driver’s signature.', ar: 'استلم ما عددته فعلياً ووثق الفرق بتوقيع السائق.' },
    { l: 3, t: 'wms', title: 'Location Not Found', s: 'The scanner shows “location not found” for a brand-new rack location.', o: [['Put the stock in a valid location and report the missing location to the WMS administrator', 100, null, 'Correct — keep stock traceable and fix the master data.'], ['Store it anyway and write the location on paper', 20, null, 'Stock becomes invisible to the system.'], ['Use a nearby location code', 0, null, 'Creates a location error deliberately.'], ['Leave the pallet in the aisle', 0, null, 'Safety hazard and untraceable stock.']], e: 'Every physical location must exist in the WMS before it is used.', ar: 'كل موقع فعلي يجب أن يكون معرّفاً في النظام قبل استخدامه.' },
    { l: 4, t: 'ecom', title: 'Crushed Parcels', s: 'Online reviews complain that parcels arrive crushed.', o: [['Analyse damage data, review packaging specs and carton strength, and test with the carrier', 100, null, 'Correct — data-driven packaging improvement.'], ['Use more tape', 20, null, 'Tape does not add box strength.'], ['Blame the courier publicly', 10, null, 'Does not solve the problem.'], ['Ignore online reviews', 0, null, 'Damages the brand.']], e: 'Packaging must be specified for the transport network — test and validate it.', ar: 'يجب تصميم التغليف بما يناسب شبكة النقل واختباره.' },
    { l: 4, t: 'safety', title: 'Damaged Rack', s: 'After a forklift impact, a rack upright looks bent and a pallet on level 3 is leaning.', o: [['Offload and isolate the bay, tag it out, and report it for rack inspection before reuse', 100, null, 'Correct — isolate and inspect.'], ['Keep picking carefully', 0, null, 'A damaged upright can collapse.'], ['Push the pallet back by hand', 0, null, 'Extremely dangerous.'], ['Repair it yourself with tape or wire', 0, null, 'Only qualified rack inspectors can approve repairs.']], e: 'Damaged racking must be offloaded and isolated until a competent person inspects it.', ar: 'الأرفف المتضررة تفرغ وتعزل حتى يفحصها شخص مختص.' },
    { l: 5, t: 'cost', title: 'The Cheap Carrier', s: 'Procurement wants to switch to a carrier that is 12% cheaper but has 85% on-time performance (current: 97%).', o: [['Calculate total cost to serve, including late-delivery penalties, complaints and lost sales, then decide or negotiate SLAs', 100, null, 'Correct — total cost, not just rate.'], ['Switch immediately — 12% is a big saving', 20, null, 'Ignores the cost of poor service.'], ['Refuse to discuss it', 20, null, 'Misses a negotiation opportunity.'], ['Split volume randomly between both', 40, null, 'Possible, but only with clear SLAs and data.']], e: 'Decisions should use total cost to serve, not unit price alone.', ar: 'القرار يعتمد على التكلفة الإجمالية للخدمة وليس السعر فقط.' },
  ];

  /* ------------------------------------------------------------------
     FASTEST ANSWER WINS (classroom) — [topic, question, [CORRECT, ...]]
     ------------------------------------------------------------------ */
  D.fastest = [
    ['putaway', 'Which equipment moves pallets horizontally at ground level?', ['Pallet jack (pallet truck)', 'Stepladder', 'Label printer', 'Stretch wrapper']],
    ['picking', 'What is a “pick face”?', ['The location from which items are picked', 'The picker’s ID photo', 'A damaged carton', 'A dock door']],
    ['dispatch', 'Which of these is an outbound activity?', ['Loading trucks', 'Receiving', 'Unloading', 'Putaway']],
    ['receiving', 'What does ASN stand for?', ['Advance Shipping Notice', 'Automatic Stock Number', 'Average Sales Number', 'Approved Supplier Name']],
    ['layout', 'What is the standard Euro pallet size?', ['1200 × 800 mm', '1000 × 1000 mm', '1500 × 1500 mm', '600 × 400 mm']],
    ['receiving', 'Which area holds goods waiting for a quality decision?', ['Quarantine', 'Golden zone', 'Staging lane', 'Pick face']],
    ['inventory', 'Replenishment means:', ['Refilling pick locations from reserve stock', 'Returning goods to suppliers', 'Recounting stock', 'Re-labelling cartons']],
    ['kpi', 'Which KPI measures how much of the ordered quantity was shipped?', ['Fill rate', 'Dock-to-stock', 'Labour turnover', 'Cube utilisation']],
    ['safety', 'PPE stands for:', ['Personal Protective Equipment', 'Pallet Picking Equipment', 'Product Packing Envelope', 'Planned Production Estimate']],
    ['ecom', 'In e-commerce, a “bundle” or “kit” is:', ['Several SKUs sold together as one item', 'A damaged return', 'A delivery truck', 'A shelf label']],
    ['inventory', 'What is “shrinkage”?', ['Loss of inventory through theft, damage or errors', 'Shrink-wrapping pallets', 'A smaller warehouse', 'Lower prices']],
    ['wms', 'Which device reads barcodes on the warehouse floor?', ['RF scanner', 'Pallet jack', 'Stretch wrapper', 'Strapping tool']],
    ['docs', 'UOM means:', ['Unit of Measure', 'Unit of Money', 'Use of Material', 'Upper Order Minimum']],
    ['returns', 'Which is a reverse-logistics activity?', ['Processing customer returns', 'Putaway of new stock', 'Wave picking', 'Receiving a purchase order']],
  ];

  /* ------------------------------------------------------------------
     WHO WANTS TO BE A WAREHOUSE MASTER? — 15-step ladder (easy → hard)
     [level, topic, question, [CORRECT, ...], explanation]
     ------------------------------------------------------------------ */
  D.millionaire = [
    [1, 'receiving', 'Which area of the warehouse receives goods from suppliers?', ['Inbound / receiving dock', 'Dispatch lanes', 'Mezzanine office', 'Car park'], 'Inbound docks are where supplier vehicles are unloaded and checked.'],
    [1, 'docs', 'What is the purpose of a pallet licence-plate label (LPN / SSCC)?', ['To uniquely identify the pallet for tracking', 'Decoration', 'To show the selling price', 'To show the driver’s name'], 'A unique pallet ID allows scanning and full traceability through the warehouse.'],
    [1, 'inventory', 'Which is a common cause of stock discrepancies?', ['Picking the wrong SKU or quantity', 'Painting the walls', 'Clean floors', 'Good lighting'], 'Transaction errors (wrong SKU, wrong quantity, unconfirmed moves) are the main source of discrepancies.'],
    [1, 'dispatch', 'Stretch wrap on a pallet is mainly used to:', ['Stabilise and secure the load', 'Make the pallet heavier', 'Hide the label', 'Cool the products'], 'Wrapping keeps cartons together during handling and transport.'],
    [2, 'picking', 'A location is empty but the system shows stock. What should the picker do?', ['Report a short-pick exception so it can be investigated and counted', 'Pick a similar SKU', 'Skip it without reporting', 'Confirm the pick anyway'], 'Exceptions must be visible in the system so the error is found and fixed.'],
    [2, 'putaway', 'What does “slotting” mean?', ['Assigning products to the most suitable storage locations', 'Cutting boxes open', 'Scheduling trucks', 'Hiring staff'], 'Good slotting reduces travel, protects products and improves ergonomics.'],
    [2, 'kpi', 'Which KPI shows the share of order lines fulfilled completely from stock at the first attempt?', ['Line fill rate', 'Dock-to-stock time', 'Cube utilisation', 'Labour turnover'], 'Line fill rate measures stock availability from the customer’s point of view.'],
    [3, 'picking', 'A pick path should be designed to:', ['Minimise travel distance', 'Maximise walking for exercise', 'Visit every aisle every time', 'Avoid the dispatch area'], 'Travel is the largest share of picking time; good routing reduces it.'],
    [3, 'layout', 'Which storage system gives direct access to every single pallet?', ['Selective pallet racking', 'Drive-in racking', 'Block stacking', 'Push-back racking'], 'Selective racking offers 100% pallet accessibility at the cost of lower density.'],
    [3, 'fifo', 'Drive-in racking (single entry) is best for:', ['Large quantities of few SKUs, accepting LIFO-type flow', 'Many SKUs that need individual access', 'Small parts picking', 'Strict FEFO pharmaceuticals'], 'Drive-in is dense but last-in pallets block earlier ones, so it suits homogeneous, non-critical stock.'],
    [4, 'inventory', 'The Economic Order Quantity (EOQ) balances:', ['Ordering cost and holding cost', 'Labour cost and rent', 'Price and tax', 'Inbound and outbound trucks'], 'EOQ finds the order size where total ordering + holding cost is lowest.'],
    [4, 'inventory', 'In a two-bin kanban system, when the first bin is empty you:', ['Trigger replenishment while using the second bin', 'Stop production', 'Count the whole warehouse', 'Return the bin to the supplier'], 'The empty bin is the visual replenishment signal.'],
    [4, 'counting', 'Slow-moving, low-value C items should usually be cycle-counted:', ['Less often than A items', 'Every day', 'More often than A items', 'Never'], 'Count frequency follows value and movement: A most often, C least.'],
    [5, 'cost', 'A Service Level Agreement (SLA) with a client defines:', ['Agreed performance standards and how they are measured', 'Staff salaries', 'The building rent', 'The product price list'], 'SLAs set measurable targets (e.g. dispatch within 24 h, 99.5% accuracy) and the reporting method.'],
    [5, 'ecom', 'Which approach reduces split shipments for multi-item e-commerce orders?', ['Consolidate items at a sortation or put-wall before packing', 'Always ship each item separately', 'Pick items in random order', 'Reduce the range to one SKU'], 'Consolidation brings all items of an order together so one parcel is shipped.'],
  ];

  /* ------------------------------------------------------------------
     WAREHOUSE ESCAPE CHALLENGE
     ------------------------------------------------------------------ */
  D.escape = {
    title: 'Mission: The Critical Order',
    story: 'A hospital needs 1,440 boxes of medical gloves shipped today before 17:00. Unlock every room of the warehouse to release the shipment.',
    rooms: [
      { title: 'Receiving Dock', t: 'receiving', l: 1, q: 'The PO is for 500 cartons. The truck delivered 480 cartons and 10 of them are damaged. How many cartons do you record as received in good condition?', type: 'number', answer: 470, hint: 'Delivered minus damaged.', e: '480 delivered − 10 damaged = 470 good cartons. The 20 short and 10 damaged are recorded on the GRN and the driver’s document.' },
      { title: 'Location Maze', t: 'putaway', l: 2, q: 'Putaway task: Aisle C, Rack 05, Level 02, Position B. The format is AISLE-RACK-LEVEL-POSITION. Which code do you scan?', type: 'choice', o: ['C-05-02-B', '05-C-B-02', 'C-02-05-B', 'B-02-05-C'], hint: 'Follow the format order exactly.', e: 'Aisle C → rack 05 → level 02 → position B = C-05-02-B.' },
      { title: 'Expiry Vault', t: 'fifo', l: 2, q: 'Glove lots: L1 expires Mar 2027, L2 expires Nov 2026, L3 expires Jan 2028. In which FEFO sequence do you pick?', type: 'choice', o: ['L2 → L1 → L3', 'L1 → L2 → L3', 'L3 → L1 → L2', 'L2 → L3 → L1'], hint: 'Earliest expiry first.', e: 'FEFO: Nov 2026 (L2), then Mar 2027 (L1), then Jan 2028 (L3).' },
      { title: 'Accuracy Lab', t: 'kpi', l: 3, q: 'Yesterday the team picked 900 lines with 9 errors. What is the picking accuracy in %? (number only)', type: 'number', answer: 99, hint: '(Lines − errors) ÷ lines × 100', e: '(900 − 9) ÷ 900 × 100 = 99%.' },
      { title: 'Load Planning', t: 'dispatch', l: 3, q: 'The order is 1,440 boxes. 24 boxes fit in one carton and 30 cartons fit on one pallet. How many pallets will you load?', type: 'number', answer: 2, hint: 'Boxes → cartons → pallets.', e: '1,440 ÷ 24 = 60 cartons; 60 ÷ 30 = 2 pallets.' },
      { title: 'Document Room', t: 'docs', l: 4, q: 'Choose the correct document flow for the life of this stock.', type: 'choice', o: ['PO → ASN → GRN → Putaway → Pick list → Delivery note', 'ASN → PO → Pick list → GRN → Delivery note → Putaway', 'GRN → PO → ASN → Putaway → Delivery note → Pick list', 'Pick list → PO → GRN → ASN → Putaway → Delivery note'], hint: 'You must order before the supplier can ship.', e: 'Purchase Order → supplier’s ASN → Goods Received Note → putaway → pick list → delivery note.' },
      { title: 'Final Gate', t: 'safety', l: 4, q: 'The truck is loaded. What must be confirmed before the driver leaves the dock?', type: 'choice', o: ['Load secured, seal number recorded, documents signed, dock released safely', 'Only that the driver has a phone', 'Nothing — speed matters most', 'That the truck is clean'], hint: 'Security + documents + safety.', e: 'Secure the load, record the seal number on the documents, get signatures, then release the dock restraint/leveller safely.' },
    ],
  };

  /* ------------------------------------------------------------------
     SPIN THE WHEEL — discussion challenges
     ------------------------------------------------------------------ */
  D.wheel = [
    { label: 'Receiving', t: 'receiving', prompts: ['Explain the four checks you perform before signing a supplier’s delivery note.', 'What do you do if the delivered quantity is higher than the PO?', 'Describe how to handle a delivery with visibly damaged cartons.'] },
    { label: 'Storage', t: 'putaway', prompts: ['Where should heavy, fast-moving and slow-moving items be stored? Explain why.', 'What is directed putaway and why do WMS systems use it?', 'Name three rules for safe pallet racking.'] },
    { label: 'Inventory', t: 'inventory', prompts: ['Explain the difference between stocktaking and cycle counting.', 'Give three common causes of stock discrepancies and how to prevent each.', 'What is safety stock and why do we need it?'] },
    { label: 'FIFO / FEFO', t: 'fifo', prompts: ['Explain FIFO vs FEFO with a supermarket example.', 'Name four product types that require FEFO.', 'When can LIFO-type flow happen physically in a warehouse?'] },
    { label: 'Picking', t: 'picking', prompts: ['Compare discrete, batch and zone picking.', 'How would you reduce picking errors by 50%?', 'What makes a good e-commerce parcel?'] },
    { label: 'Safety', t: 'safety', prompts: ['Name five safety hazards you can find in a warehouse.', 'What should happen after a near-miss?', 'Which PPE is required in your warehouse, and why?'] },
    { label: 'KPIs', t: 'kpi', prompts: ['Define OTIF and explain why customers care about it.', 'Which three KPIs would you put on a warehouse dashboard, and why?', 'How do you calculate inventory accuracy?'] },
    { label: 'Leadership', t: 'team', prompts: ['How would you keep a team motivated during peak season?', 'A strong picker suddenly makes many errors. What do you do?', 'How do you run an effective 10-minute shift huddle?'] },
  ];

  /* ------------------------------------------------------------------
     MISTAKE HUNTER / SPOT THE MISTAKE — illustrated scenes
     m: true = mistake (award points), m: false = correct practice (penalty if clicked)
     objects without m are decoration
     ------------------------------------------------------------------ */
  D.scenes = [
    {
      id: 'aisle', use: 'hunter', title: 'Storage Aisle', intro: 'A busy storage aisle in a distribution centre. Find every operational and safety mistake.',
      objects: [
        { k: 'rack', x: 40, y: 90, w: 470, beams: [200, 320, 500] },
        { k: 'walkway', x1: 560, x2: 1000, y: 545 },
        { k: 'box', x: 60, y: 200, w: 130, h: 80, label: '45 kg', m: true, t: 'safety', name: 'Heavy carton stored on the top level', e: 'Heavy items belong on low levels. Up high they overload beams and injure people when handled overhead.' },
        { k: 'box', x: 300, y: 200, w: 80, h: 50, label: '2 kg', m: false, name: 'Light cartons on the top level', e: 'Light items on high levels are correct practice.' },
        { k: 'pallet', x: 395, y: 320, w: 210, h: 80, wrap: true, m: true, t: 'putaway', name: 'Pallet overhanging the rack beam', e: 'The pallet sticks out past the rack. It can fall or be hit by a forklift — pallets must sit squarely on both beams.' },
        { k: 'pallet', x: 70, y: 500, w: 180, h: 110, wrap: true, label: 'A-01-01', m: false, name: 'Wrapped, labelled pallet at floor level', e: 'Correctly wrapped, labelled and stored.' },
        { k: 'blockedExt', x: 590, y: 500, m: true, t: 'safety', name: 'Fire extinguisher blocked by cartons', e: 'Fire equipment must always be visible and reachable.' },
        { k: 'spill', x: 760, y: 528, sign: false, m: true, t: 'safety', name: 'Liquid spill with no warning or clean-up', e: 'Spills must be cordoned off, signed and cleaned immediately to prevent slips and forklift skids.' },
        { k: 'person', x: 850, y: 512, vest: false, m: true, t: 'safety', name: 'Worker in the operating area without a hi-vis vest', e: 'High-visibility clothing helps forklift drivers see pedestrians.' },
        { k: 'person', x: 955, y: 512, vest: true, helmet: true, m: false, name: 'Worker wearing correct PPE', e: 'This worker follows the PPE rules.' },
      ],
    },
    {
      id: 'dock', use: 'hunter', title: 'Loading Dock', intro: 'The outbound loading dock during the afternoon wave.',
      objects: [
        { k: 'dock', x: 30, y: 150, w: 210, h: 250, truck: true, m: false, name: 'Truck docked with wheel chock in place', e: 'Correct: vehicle restrained before loading.' },
        { k: 'dock', x: 270, y: 150, w: 210, h: 250, truck: false, m: true, t: 'safety', name: 'Open dock door with no truck and no barrier', e: 'A drop of over a metre: open docks without a vehicle must be closed or barriered.' },
        { k: 'forklift', x: 500, y: 512, lift: 210, load: true, m: true, t: 'safety', name: 'Forklift travelling with the load raised high', e: 'Loads must travel low (about 15 cm off the floor) and tilted back for stability.' },
        { k: 'pallet', x: 690, y: 512, w: 95, h: 120, wrap: true, label: 'SO-101', m: false, name: 'Stretch-wrapped pallet ready for loading', e: 'Correct: wrapped and labelled with the order number.' },
        { k: 'leaning', x: 800, y: 512, m: true, t: 'putaway', name: 'Pallets stacked too high and leaning', e: 'Unstable stacks can collapse. Respect maximum stacking heights.' },
        { k: 'exit', x: 928, y: 300, w: 64, h: 212, blocked: true, m: true, t: 'safety', name: 'Emergency exit blocked by pallets', e: 'Emergency exits must be clear at all times.' },
      ],
    },
    {
      id: 'packing', use: 'spot', title: 'Packing Area', intro: 'E-commerce packing area. Ask the class to call out the mistakes.',
      objects: [
        { k: 'person', x: 165, y: 470, vest: true, m: false, name: 'Packer working at the correct table height', e: 'Good ergonomics at the packing station.' },
        { k: 'table', x: 40, y: 500, w: 270 },
        { k: 'cable', x1: 330, x2: 480, y: 530, m: true, t: 'safety', name: 'Cable across the walkway (trip hazard)', e: 'Route cables overhead or use cable covers.' },
        { k: 'person', x: 590, y: 512, pose: 'bend', vest: true, m: true, t: 'safety', name: 'Lifting with a bent back', e: 'Bend the knees, keep the back straight and the load close to the body.' },
        { k: 'climb', x: 690, y: 512, m: true, t: 'safety', name: 'Standing on cartons to reach a high shelf', e: 'Use a proper step or ladder — never cartons or chairs.' },
        { k: 'sag', x: 830, y: 260, w: 150, m: true, t: 'putaway', name: 'Overloaded shelf — the beam is bending', e: 'Respect shelf load ratings; a bending beam can collapse.' },
        { k: 'pallet', x: 835, y: 512, w: 140, h: 90, wrap: true, label: 'LABELLED', m: false, name: 'Labelled outbound parcels on a pallet', e: 'Correct: parcels labelled and consolidated for the carrier.' },
      ],
    },
    {
      id: 'bulk', use: 'spot', title: 'Bulk Storage', intro: 'Bulk storage and charging area. Find what is wrong — and what is right.',
      objects: [
        { k: 'rack', x: 30, y: 120, w: 300, beams: [260, 500] },
        { k: 'pallet', x: 45, y: 260, w: 260, h: 90, broken: true, m: true, t: 'putaway', name: 'Damaged pallet stored in the racking', e: 'Broken pallets can fail under load. Remove them from use.' },
        { k: 'pallet', x: 45, y: 500, w: 260, h: 120, wrap: true, m: false, name: 'Good pallet at floor level', e: 'Correct storage.' },
        { k: 'blockstack', x: 365, y: 512, m: true, t: 'putaway', name: 'Block stack too high — bottom cartons crushing', e: 'Respect the maximum stacking height printed on cartons.' },
        { k: 'forklift', x: 490, y: 512, lift: 90, load: false, rider: true, m: true, t: 'safety', name: 'Person riding on the forks', e: 'Never ride on forks. Use an approved work platform.' },
        { k: 'spill', x: 735, y: 530, sign: true, m: false, name: 'Spill cordoned off with a wet-floor sign', e: 'Correct: the spill is signed while it is cleaned.' },
        { k: 'hazmat', x: 790, y: 512, m: true, t: 'safety', name: 'Flammable drums next to the battery-charging station', e: 'Flammables must be segregated from ignition sources such as charging areas.' },
        { k: 'ext', x: 965, y: 400, m: false, name: 'Fire extinguisher visible and accessible', e: 'Correct: visible, signed and unobstructed.' },
      ],
    },
  ];

  /* ------------------------------------------------------------------
     PICK & PACK CATALOGUE (orders are generated automatically)
     ------------------------------------------------------------------ */
  D.catalog = [
    { name: 'Polo Shirt', code: 'POL', colors: [['Navy', '#2E4057'], ['White', '#F2F2F0'], ['Grey', '#9AA3AB']], sizes: ['S', 'M', 'L'] },
    { name: 'Sneakers', code: 'SNK', colors: [['White', '#F2F2F0'], ['Black', '#2B2B2B']], sizes: ['40', '41', '42'] },
    { name: 'Denim Jeans', code: 'JNS', colors: [['Blue', '#4A6A8A'], ['Black', '#2B2B2B']], sizes: ['30', '32', '34'] },
    { name: 'Baseball Cap', code: 'CAP', colors: [['Navy', '#2E4057'], ['Beige', '#CDBB94']], sizes: ['OS'] },
    { name: 'Hoodie', code: 'HOD', colors: [['Grey', '#9AA3AB'], ['Olive', '#7A7F5A']], sizes: ['M', 'L', 'XL'] },
    { name: 'Summer Dress', code: 'DRS', colors: [['Sand', '#D8C3A0'], ['Sage', '#9DAF94']], sizes: ['S', 'M'] },
  ];
  D.customers = ['Mona K. — Cairo', 'Omar S. — Giza', 'Layla H. — Alexandria', 'Youssef A. — Mansoura', 'Nour E. — Tanta', 'Karim F. — Port Said', 'Salma R. — Assiut', 'Hassan M. — Suez'];

  /* ------------------------------------------------------------------
     SPACE OPTIMIZATION — zones and products
     ------------------------------------------------------------------ */
  D.space = {
    zones: [
      { id: 'golden', name: 'Golden Zone', desc: 'Waist-height pick faces next to dispatch' },
      { id: 'floor', name: 'Ground-Level Pallet Picks', desc: 'Floor locations close to dispatch' },
      { id: 'high', name: 'High-Bay Reserve', desc: 'Upper rack levels for reserve pallets' },
      { id: 'back', name: 'Back Area', desc: 'Far from the docks, for slow movers' },
      { id: 'mezz', name: 'Mezzanine Shelving', desc: 'Small-parts bins and shelving' },
      { id: 'cage', name: 'Secure Cage', desc: 'Locked, CCTV, restricted access' },
      { id: 'haz', name: 'Hazmat Store', desc: 'Ventilated, segregated, fire-rated' },
      { id: 'cold', name: 'Cold Room 2–8 °C', desc: 'Temperature-controlled and monitored' },
    ],
    products: [
      { n: 'Bottled water (6-packs)', d: 'Heavy · very fast moving', best: ['floor'], ok: ['golden'], l: 1, e: 'Heavy and fast: pick at ground level close to dispatch to avoid lifting and long travel.' },
      { n: 'Best-selling T-shirts', d: 'Light · very fast moving', best: ['golden'], ok: ['mezz', 'floor'], l: 1, e: 'Light fast movers belong in the golden zone — shortest travel, best ergonomic height.' },
      { n: 'Smartphones', d: 'Small · very high value', best: ['cage'], ok: [], l: 1, e: 'High-value items need secure, access-controlled storage with CCTV.' },
      { n: 'Aerosol deodorants', d: 'Flammable · pressurised', best: ['haz'], ok: [], l: 2, e: 'Aerosols are flammable dangerous goods and must be segregated in a ventilated hazmat area.' },
      { n: 'Fresh yoghurt', d: 'Chilled 2–8 °C', best: ['cold'], ok: [], l: 1, e: 'Chilled products must stay in the cold chain at all times.' },
      { n: 'Christmas decorations (in June)', d: 'Seasonal · currently slow', best: ['back'], ok: ['high'], l: 2, e: 'Out-of-season stock should not take prime space; keep it far from the docks.' },
      { n: 'Reserve pallets of a fast mover', d: 'Full pallets · replenishment stock', best: ['high'], ok: ['back'], l: 3, e: 'Reserve pallets sit on upper levels and replenish the pick face below.' },
      { n: 'Small spare parts (screws, fittings)', d: 'Many small SKUs · slow', best: ['mezz'], ok: ['back'], l: 2, e: 'Small slow items fit bin shelving on a mezzanine, using vertical space.' },
      { n: 'Solvent-based paint', d: 'Flammable liquid', best: ['haz'], ok: [], l: 3, e: 'Flammable liquids need segregated, fire-rated storage with spill containment.' },
      { n: 'Luxury watches', d: 'Very high value · small', best: ['cage'], ok: [], l: 2, e: 'Theft risk: secure cage with restricted access.' },
      { n: 'Phone cases', d: 'Small · fast · low value', best: ['golden'], ok: ['mezz'], l: 3, e: 'Fast movers go to the golden zone even when they are low value.' },
      { n: 'Lithium batteries (bulk)', d: 'Dangerous goods class 9', best: ['haz'], ok: ['cage'], l: 4, e: 'Lithium batteries carry a fire risk and need segregated dangerous-goods storage.' },
      { n: 'Perfume', d: 'Flammable (alcohol) · high value', best: ['haz'], ok: ['cage'], l: 4, e: 'Perfume is a flammable liquid and high value: hazmat store with access control is best.' },
      { n: 'Last-season fashion stock', d: 'Slow · awaiting outlet sale', best: ['back'], ok: ['high'], l: 3, e: 'Slow movers should not block prime locations.' },
      { n: 'Insulin pens', d: 'Chilled 2–8 °C · high value', best: ['cold'], ok: [], l: 4, e: 'Temperature control comes first for medicines (with access control in the cold room).' },
      { n: 'Washing machines', d: 'Bulky · heavy · medium speed', best: ['floor'], ok: ['back'], l: 3, e: 'Bulky, heavy goods are handled at floor level with equipment.' },
      { n: 'Cooking oil cases', d: 'Heavy cases · fast', best: ['floor'], ok: ['golden'], l: 2, e: 'Heavy fast cases go at ground level near dispatch.' },
    ],
  };

  /* ------------------------------------------------------------------
     SIMULATIONS DATA
     ------------------------------------------------------------------ */
  // Receiving: best = 'accept' | 'report' | 'hold' | 'reject'
  D.receiving = [
    {
      l: 1, supplier: 'Nile Textiles Co.', po: 'PO-45821', asn: 'ASN-99812', info: 'Truck 14:10 · 6 pallets · ambient fashion goods',
      lines: [
        { sku: 'POL-NAV-M', desc: 'Men’s Polo Navy M', po: 200, qty: 200, note: 'Cartons intact, labels match the PO.', best: 'accept', ok: [], e: 'Quantity and condition match — accept and post the GRN.' },
        { sku: 'BLS-WHT-S', desc: 'Ladies Blouse White S', po: 150, qty: 140, note: '10 units short. Cartons intact.', best: 'report', ok: [], e: 'Receive the 140 counted and report the 10-unit shortage on the delivery note and to purchasing.' },
        { sku: 'JKT-RED-6Y', desc: 'Kids Jacket Red 6Y', po: 80, qty: 80, note: '3 cartons crushed; 12 units have torn packaging and stains.', best: 'report', ok: ['hold'], e: 'Accept the good units, record the 12 damaged units on the carrier document with photos, and segregate them.' },
        { sku: 'JNS-BLU-32', desc: 'Denim Jeans Blue 32', po: 0, qty: 60, note: 'This item is NOT on the Purchase Order.', best: 'reject', ok: ['hold'], e: 'Items not on the PO should not enter stock. Reject (or hold only if purchasing approves).' },
        { sku: 'BLT-BLK', desc: 'Leather Belt Black', po: 100, qty: 100, note: 'Barcode labels missing — the SKU cannot be verified.', best: 'hold', ok: [], e: 'Quarantine until the items are identified and labelled. Unverified stock creates inventory errors.' },
        { sku: 'SCF-BEI', desc: 'Scarf Beige', po: 120, qty: 130, note: '10 units over the PO quantity.', best: 'report', ok: ['hold'], e: 'Receive the PO quantity and report the 10-unit overage for a purchasing decision (accept or return).' },
      ],
    },
    {
      l: 3, supplier: 'Delta Fresh Foods', po: 'PO-77310', asn: 'ASN-55120', info: 'Reefer truck 06:30 · required temperature 0–5 °C · minimum shelf life at receipt: 21 days',
      lines: [
        { sku: 'YOG-6PK', desc: 'Yoghurt 6-pack', po: 300, qty: 300, note: 'Product temperature 4 °C. 45 days of shelf life.', best: 'accept', ok: [], e: 'Temperature and shelf life OK — accept.' },
        { sku: 'CHS-FRS', desc: 'Fresh Cheese 500 g', po: 100, qty: 100, note: 'Product temperature measured at 11 °C.', best: 'reject', ok: ['hold'], e: 'The cold chain was broken (required 0–5 °C). Reject to protect food safety.' },
        { sku: 'OJ-1L', desc: 'Orange Juice 1 L', po: 240, qty: 240, note: 'Expiry in 5 days. Policy requires at least 21 days at receipt.', best: 'reject', ok: [], e: 'It fails the minimum shelf-life policy — the stock cannot be sold in time.' },
        { sku: 'BTR-200', desc: 'Butter 200 g', po: 200, qty: 180, note: '20 units short. Temperature OK.', best: 'report', ok: [], e: 'Accept 180 and record the shortage.' },
        { sku: 'LBN-500', desc: 'Labneh 500 g', po: 150, qty: 150, note: 'Batch numbers on the cartons do not match the delivery note. Temperature OK.', best: 'hold', ok: [], e: 'Traceability issue: quarantine until the supplier confirms the correct batch information.' },
        { sku: 'MLK-1L', desc: 'Milk 1 L', po: 500, qty: 500, note: '2 cartons (24 units) leaking on the pallet. Rest OK.', best: 'report', ok: ['hold'], e: 'Accept the good units, reject/record the 24 leaking units on the delivery documents.' },
      ],
    },
  ];

  // Storage slotting simulation products
  D.storage = [
    { n: 'Tile adhesive bags', kg: 25, v: 'B' },
    { n: 'Bottled water packs', kg: 9, v: 'A' },
    { n: 'Paper towels (bulky, light)', kg: 3, v: 'C' },
    { n: 'Motor oil cartons', kg: 30, v: 'A' },
    { n: 'Phone chargers', kg: 4, v: 'A' },
    { n: 'Spare fan belts', kg: 2, v: 'C' },
    { n: 'Paint buckets 15 L', kg: 18, v: 'B' },
    { n: 'Rice sacks', kg: 40, v: 'B' },
    { n: 'Seasonal garden lights', kg: 5, v: 'C' },
    { n: 'Coffee capsules', kg: 6, v: 'A' },
    { n: 'Printer toner', kg: 7, v: 'B' },
    { n: 'Spare light bulbs', kg: 3, v: 'C' },
  ];

  // Dispatch planning simulation — times in hours from today 00:00 (36 = tomorrow 12:00)
  D.dispatch = [
    {
      l: 3, now: 12, title: 'Afternoon Dispatch — Cairo DC',
      trucks: [{ id: 'TR-1', route: 'North', cap: 10, dep: 14, transit: 3 }, { id: 'TR-2', route: 'South', cap: 8, dep: 15, transit: 2 }, { id: 'TR-3', route: 'North', cap: 6, dep: 19, transit: 3 }],
      orders: [
        { id: 'SO-101', cust: 'Hypermarket (VIP)', route: 'North', pal: 4, due: 18, pri: 'VIP' },
        { id: 'SO-102', cust: 'Pharmacy chain', route: 'South', pal: 3, due: 18, pri: 'Express' },
        { id: 'SO-103', cust: 'Fashion store', route: 'North', pal: 5, due: 23, pri: 'Standard' },
        { id: 'SO-104', cust: 'E-commerce hub', route: 'South', pal: 6, due: 36, pri: 'Standard' },
        { id: 'SO-105', cust: 'Restaurant group', route: 'North', pal: 2, due: 20, pri: 'Express' },
        { id: 'SO-106', cust: 'Retail outlet', route: 'North', pal: 3, due: 34, pri: 'Standard' },
        { id: 'SO-107', cust: 'Medical clinic', route: 'South', pal: 2, due: 20, pri: 'Express' },
      ],
    },
    {
      l: 5, now: 10, title: 'Peak Day — National DC',
      trucks: [{ id: 'TR-A', route: 'East', cap: 12, dep: 13, transit: 4 }, { id: 'TR-B', route: 'West', cap: 10, dep: 12, transit: 5 }, { id: 'TR-C', route: 'East', cap: 8, dep: 16, transit: 4 }, { id: 'TR-D', route: 'West', cap: 6, dep: 17, transit: 5 }],
      orders: [
        { id: 'SO-201', cust: 'Hospital (critical)', route: 'West', pal: 4, due: 17, pri: 'VIP' },
        { id: 'SO-202', cust: 'Supermarket DC', route: 'East', pal: 8, due: 18, pri: 'Express' },
        { id: 'SO-203', cust: 'Online marketplace', route: 'East', pal: 6, due: 22, pri: 'Standard' },
        { id: 'SO-204', cust: 'Electronics store', route: 'West', pal: 5, due: 23, pri: 'Standard' },
        { id: 'SO-205', cust: 'Bakery chain', route: 'East', pal: 3, due: 18, pri: 'Express' },
        { id: 'SO-206', cust: 'Fashion boutique', route: 'West', pal: 3, due: 40, pri: 'Standard' },
        { id: 'SO-207', cust: 'Pharmacy', route: 'East', pal: 2, due: 21, pri: 'Express' },
        { id: 'SO-208', cust: 'Furniture store', route: 'East', pal: 4, due: 38, pri: 'Standard' },
      ],
    },
  ];

  // Picking simulation product names
  D.pickItems = ['Polo Shirt Navy M', 'Sneakers White 42', 'Denim Jeans Blue 32', 'Hoodie Grey L', 'Baseball Cap Beige', 'Summer Dress Sage S', 'Phone Case Black', 'Wireless Earbuds', 'Coffee Mug Set', 'Desk Lamp', 'Yoga Mat', 'Water Bottle 750 ml', 'Backpack Grey', 'Sunglasses', 'Notebook A5', 'Scarf Beige'];
})(window.WM);
