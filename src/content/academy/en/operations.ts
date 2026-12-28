import type { GuideCategory } from "../types";

export const operations: GuideCategory = {
  id: "operations",
  title: "Operations",
  description: "Daily trip work, from the load request to closing the file.",
  guides: [
    {
      slug: "dashboard",
      title: "Overview",
      description: "The screen to start your day with: today’s trips, profit and the work waiting for you.",
      purpose: "Shows a summary of all modules on one screen. In a few seconds you see what is on track and what is waiting for you.",
      when: ["Every morning, at the start of the day", "During the day, to check for overdue work", "When you give a manager a short status update"],
      who: "The office team that uses the panel",
      place: "Operasyon › Genel bakış (Operations › Overview; the page the panel opens on)",
      sections: [
        {
          id: "ust-kutular",
          title: "The four boxes at the top",
          blocks: [
            { shot: "dashboard", alt: "Overview: today’s trips, vehicles on the road, weekly gross profit, items awaiting action, income and expense chart and today’s operation" },
            { list: ["**Bugünkü seferler** (Today’s trips): trips with loading, transit or delivery today.", "**Sahadaki araçlar** (Vehicles on the road): vehicles that are on a trip now, and those available.", "**Haftalık brüt kâr** (Weekly gross profit): income of the trips delivered in the last 7 days minus the expenses entered.", "**Aksiyon bekleyenler** (Awaiting action): the total of trips, receivables, tasks, documents and services that need attention."] },
            { p: "Click a box to open the related list. From the box in the top right corner you can switch between the **Genel müdür** (General manager) view with income and profit, and the **Operasyon müdürü** (Operations manager) view with the daily work." },
          ],
        },
        {
          id: "dikkat",
          title: "Items that need attention",
          blocks: [
            { p: "The cards in the middle of the page show the work you need to deal with today. If nothing is waiting, the card does not appear at all." },
            { shot: "dashboard-attention", alt: "The whole overview page: cards that need attention and the table of today’s deliveries" },
            { list: ["**Trips:** those past their delivery date and files waiting for documents.", "**Receivables:** overdue amounts.", "**Documents:** expired or awaiting approval; vehicles and drivers whose required documents were never uploaded.", "**Maintenance:** vehicles whose service mileage or date has come.", "**Tasks:** those that are overdue or due today."] },
            { p: "The link under each card takes you to the list for that job, showing only the related records. Clearing this section first is a good way to start the day." },
          ],
        },
        {
          id: "gider-girilmedi",
          title: "Why does the profit look incomplete?",
          blocks: [
            { p: "Profit is calculated from the expenses entered in the trip files. If a trip has no expenses, the panel marks it with **Gider girilmedi** (No expenses entered); once you enter them, the figure corrects itself. See [Trip expenses](trip-costs)." },
          ],
        },
      ],
      related: ["trip-file", "tasks", "trip-profitability"],
      keywords: "dashboard home summary kpi daily genel bakış",
    },
    {
      slug: "planning",
      title: "Trip planning board",
      description: "See the day and week of your vehicles at a glance and place loads on empty vehicles.",
      purpose: "Answers three questions on one screen: where is each vehicle, when does it become free, and which loads are waiting for a vehicle?",
      when: ["When you plan the next day", "When you look for a suitable vehicle for a new load", "When you want to spot an empty vehicle"],
      who: "Planning, Operations, Manager and Company administrator; Fleet can only view",
      place: "Operasyon › Sefer planlama (Operations › Trip planning)",
      sections: [
        {
          id: "tahta",
          title: "Read the board",
          blocks: [
            { shot: "planning-week", alt: "Weekly planning board: waiting loads on the left, vehicle rows with trips placed on the days on the right" },
            { list: ["**Left side:** loads waiting for a vehicle. It stays in place when you scroll the board.", "**Each row is a vehicle:** plate, driver, body, capacity and attached trailer, with any document, maintenance or leave warning below.", "**Each box is a trip:** customer, route, time and status. Click it to open the trip file.", "**Top row:** number of empty vehicles and drivers, vehicles with warnings and the share of vehicles that are planned."] },
            { p: "Vehicles are sorted to suit your work: those with trips on those days are at the top, those that are empty and ready to go are in the middle, and those that cannot go are at the bottom." },
            { p: "The **Günlük** (Daily) view shows hours and the **Haftalık** (Weekly) view shows days. Use the arrows to move to the previous or next period, and the icon on the right to switch between board and list." },
            { shot: "planning-day", alt: "Daily planning board: trips on a timeline, trips without a time in a separate section" },
            { p: "In the daily view, trips without a time are shown on the vehicle’s row under **Saati girilmedi** (No time entered)." },
          ],
        },
        {
          id: "bulma",
          title: "Find the vehicle you are looking for",
          blocks: [
            { p: "If your fleet is large, type a plate, driver, customer or city in the field above the board; only matching vehicles and trips remain. Choose a single body type in the box next to it (for example Frigo, refrigerated) to see the empty refrigerated vehicles at a glance." },
          ],
        },
        {
          id: "yuk-yerlestirme",
          title: "Place a load on a vehicle",
          blocks: [
            { p: "Drag the load card on the left to the box for the right day on the vehicle’s row, or click **Araç ata** (Assign vehicle) on the card. Both open the same window; the assignment is made when you confirm it. Details: [Load requests and assigning a vehicle](loads)." },
            { info: "“Önceki seferi henüz teslim edilmedi” (Previous trip not delivered yet) means the vehicle still appears busy although the delivery date has passed. If the trip was delivered, update its file and the vehicle becomes free." },
          ],
        },
      ],
      related: ["loads", "vehicle-check", "driver-dispatch"],
      keywords: "plan calendar board weekly daily empty vehicle available drag drop search body type refrigerated trailer sefer planlama",
    },
    {
      slug: "loads",
      title: "Load requests and assigning a vehicle",
      description: "Record a load from a customer and turn it into a trip in one step when the vehicle is known.",
      purpose: "Keeps loads without a vehicle from being forgotten. When a vehicle is chosen, the load becomes a trip file together with all its details.",
      when: ["When a customer reports a load but the vehicle is not known yet", "When you plan several loads at once", "When you give the load of a cancelled trip to another vehicle"],
      who: "Planning, Operations, Manager and Company administrator",
      place: "Sefer planlama › Bekleyen yükler (Trip planning › Waiting loads)",
      sections: [
        {
          id: "talep-ekleyin",
          title: "Add a load request",
          blocks: [
            { steps: ["Click **Yük talebi ekle** (Add load request) below the list of waiting loads.", "Choose the **Müşteri** (Customer). For a customer you have worked with before, **Son hatlar** (Recent lanes) appear; click one to fill in the cities and addresses.", "For a new lane, enter the **Yükleme şehri** (Loading city) and **Teslimat şehri** (Delivery city).", "Enter the loading and delivery dates the customer wants.", "Enter the **Navlun** (Freight); if you have them, add the load, body type, tonnage, customer reference and a note.", "Click **Yük talebini ekle** (Add the load request). The load joins the waiting list."] },
            { shot: "load-add", alt: "Add load request window: customer, recent lanes, cities, addresses, dates, load, tonnage and freight" },
            { info: "If the price is not known yet, leave the freight empty. The load moves on as **Fiyat bekliyor** (Awaiting price) even after a vehicle is assigned; you are asked for the amount when the invoice is prepared." },
          ],
        },
        {
          id: "bekleyen-yukler",
          title: "Follow the waiting loads",
          blocks: [
            { p: "Loads are sorted by date. Those whose loading day has passed are at the top with a red **Günü geçti** (Date passed) label. From the card you can edit a load, or cancel it by giving a reason." },
            { shot: "planning-loads", alt: "Waiting loads: one past its date and others waiting for a vehicle" },
          ],
        },
        {
          id: "arac-atayin",
          title: "Assign a vehicle",
          blocks: [
            { steps: ["Click **Araç ata** (Assign vehicle) on the card, or drag the card to the vehicle’s day on the board.", "Choose **Araç & şoför** (Vehicle & driver). Vehicles suitable for this load are at the top of the list; the others show why they are not suitable.", "Read the suitability result below.", "Check the dates and change them if needed.", "Choose the **Operasyon tipi** (Operation type); it determines the required documents of the trip.", "If you like, add a **Şoför notu** (Note for the driver) such as the entrance gate or the contact person. It is added to the message sent to the driver.", "Click **Sefere ata** (Assign to trip). The trip file opens and the load leaves the waiting list."] },
            { shot: "load-assign", alt: "Assign load to trip window: the vehicle and driver are suitable for the assignment" },
            { p: "The address, reference, load details and freight you entered for the load are carried over to the trip; you do not type them again. If the vehicle is not suitable, the **Sefere ata** (Assign to trip) button stays disabled and the reason is shown. See [Vehicle and driver suitability check](vehicle-check)." },
          ],
        },
        {
          id: "parsiyel",
          title: "Put partial loads on the same vehicle",
          blocks: [
            { p: "If you carry the loads of several customers in one vehicle on the same days, open a separate trip for each load. When you choose **Yurt içi · Parsiyel** (Domestic · Partial) as the operation type, the vehicle does not count as full; the remaining space is calculated." },
            { shot: "load-assign-partial", alt: "Assigning a partial load: the vehicle has another partial trip and both loads fit its capacity" },
            { list: ["For international, ADR and refrigerated trips, tick the **Parsiyel yük** (Partial load) box.", "Enter the tonnages; the panel does not allow the assignment if the loads together exceed the vehicle’s capacity.", "The other trip on the vehicle must be partial too. A vehicle carrying a full load is not given a second one."] },
          ],
        },
      ],
      related: ["planning", "vehicle-check", "first-trip"],
      keywords: "load request waiting load assign vehicle freight partial recent lanes awaiting price yük talebi",
    },
    {
      slug: "first-trip",
      title: "Creating a new trip",
      description: "Enter the customer, route, dates, vehicle and freight on one screen and open the trip file.",
      purpose: "Turns a transport job with a known vehicle and driver straight into a trip. The trip file opens ready, with its list of required documents.",
      when: ["When you take on a job and already know the vehicle", "When you plan an urgent load from a phone call straight away", "When you try your first trip in Seferhane"],
      who: "Planning, Operations, Sales, Manager and Company administrator",
      place: "Genel bakış, Sefer planlama or Operasyon dosyaları › Yeni sefer (Overview, Trip planning or Trip files › New trip)",
      before: ["At least one [customer](setup-customers), one [vehicle](setup-vehicles) and a driver assigned to it."],
      sections: [
        {
          id: "olusturun",
          title: "Create the trip",
          blocks: [
            { p: "The fields marked with an asterisk are enough; you can complete the rest later in the file." },
            { steps: ["Click **Yeni sefer** (New trip).", "Choose the **Müşteri** (Customer). If they are not in the list, add them straight away with **Yeni müşteri** (New customer) at the bottom.", "Click a route under **Son hatlar** (Recent lanes), or enter the **Yükleme şehri** (Loading city) and **Teslimat şehri** (Delivery city). Provinces and districts are suggested from the first letters.", "Enter the dates. Pick them from the calendar or type them like **31.12.2026**. If you enter times too, the conflict check is more accurate.", "Choose the **Operasyon tipi** (Operation type). It determines the required documents of the trip.", "Enter the **Navlun** (Freight). If you have an [agreed rate](tariffs) with the customer for this lane, the price is filled in automatically.", "Choose **Araç & şoför** (Vehicle & driver) and read the suitability result. Suitable vehicles are at the top of the list.", "Click **Seferi oluştur** (Create trip)."] },
            { shot: "trip-new", alt: "Create new trip window: customer, recent lanes, cities, addresses, dates, agreed price filled in automatically and a suitable vehicle" },
            { tip: "If you do the same job again for the same customer, open the file of the old trip and choose **Kopyala** (Copy) from the three dots in the top right corner. Everything except the dates, vehicle and customer reference is filled in." },
          ],
        },
        {
          id: "adres",
          title: "You do not retype addresses for every trip",
          blocks: [
            { p: "The **Yükleme adresi** (Loading address) and **Teslimat adresi** (Delivery address) appear in the message sent to the driver. Enter a customer’s address in a city once; when you open a new trip for that customer in the same city, the last address is filled in. If it is different this time, just overwrite it." },
          ],
        },
        {
          id: "fiyat-belli-degilse",
          title: "If the price is not known yet",
          blocks: [
            { p: "You can leave the **Navlun** (Freight) field empty and open the trip. It appears in the list with the label **Fiyat bekliyor** (Awaiting price) and is not included in income totals. When the price is settled, enter it with the **Navlunu gir** (Enter freight) button in the trip file; if you forget, the panel asks for it [when the invoice is prepared](invoices)." },
          ],
        },
        {
          id: "istege-bagli",
          title: "Optional details",
          blocks: [
            { list: ["**Aracın tahmini dönüş tarihi** (Estimated return date of the vehicle): enter it if the vehicle stays busy for a while after delivery. If it is empty, the vehicle counts as busy until the delivery day.", "**Body type, tonnage, load description, customer reference and note:** body type and tonnage are compared with the vehicle you choose; the reference and the note appear in the message to the driver.", "**Parsiyel yük** (Partial load): if the loads of other customers travel in the same vehicle. See [Partial loads](loads#parsiyel).", "**Dönüş yükü ekle** (Add return load): if the vehicle brings back another load. See [International trips and return loads](international-trips)."] },
          ],
        },
        {
          id: "yuk-mu-sefer-mi",
          title: "Load request or new trip?",
          blocks: [
            {
              table: {
                head: ["Situation", "Use"],
                rows: [
                  ["The vehicle is known and the job is certain", "New trip"],
                  ["The vehicle is not known yet", "[Load request](loads)"],
                  ["The customer is waiting for a price", "[Quote](quotes); turn it into a trip when it is accepted"],
                ],
              },
            },
          ],
        },
      ],
      related: ["vehicle-check", "trip-file", "tariffs"],
      keywords: "open trip add trip create trip file freight agreed price recent lanes copy address awaiting price yeni sefer",
    },
    {
      slug: "vehicle-check",
      title: "Vehicle and driver suitability check",
      description: "When you choose a vehicle, the panel checks documents, leave, conflicts and capacity for you.",
      purpose: "Prevents a vehicle with an expired inspection, a driver on leave or a vehicle that is already busy from being put on a trip by mistake.",
      when: ["When you open a new trip", "When you assign a vehicle to a load", "When you change the vehicle or driver of a trip"],
      who: "Everyone who plans trips",
      place: "The new trip, assign load and change vehicle / driver windows",
      sections: [
        {
          id: "uc-sonuc",
          title: "You see one of three results",
          blocks: [
            {
              table: {
                head: ["Result", "Meaning", "Can it be assigned?"],
                rows: [
                  ["Green", "Documents are valid and the dates are free", "Yes"],
                  ["Yellow", "There is something to consider; the reason is shown", "Yes, the decision is yours"],
                  ["Red", "Something prevents the assignment; the reason is shown", "No"],
                ],
              },
            },
            { shot: "load-assign-blocked", alt: "Red warning shown when a vehicle with an expired inspection is chosen: not fit for departure" },
          ],
        },
        {
          id: "liste",
          title: "You also see the result in the vehicle list",
          blocks: [
            { p: "When the **Araç & şoför** (Vehicle & driver) list opens, all vehicles are checked for that load and those dates. Suitable ones come first, followed by those with a warning. Vehicles that cannot go are at the bottom; they cannot be selected, but the reason is shown next to them." },
            { shot: "vehicle-picker", alt: "Vehicle and driver list: suitable vehicles first; the others show on another trip, in maintenance, driver on leave or inspection expired" },
            { p: "When you change the dates or the tonnage, the list is calculated again." },
          ],
        },
        {
          id: "engeller",
          title: "What prevents an assignment",
          blocks: [
            {
              table: {
                head: ["Reason", "What to do"],
                rows: [
                  ["A document of the vehicle, its trailer or the driver has expired", "[Upload the new one](document-compliance) and have it approved"],
                  ["The vehicle or its trailer is in maintenance", "Enter the return date on the vehicle card; trips can be opened for the days after it. If the service is finished, change the status"],
                  ["No driver is assigned to the vehicle", "Choose a driver on the [vehicle card](vehicle-card)"],
                  ["The driver has left the company or is on approved leave that day", "Choose another driver"],
                  ["The vehicle is on another trip on that day or at that time", "Change the date or choose another vehicle"],
                  ["The vehicle is on another trip the same day and no times are entered", "Enter the times of both trips to open a second trip on the same day"],
                  ["Together with the partial loads on the vehicle, the capacity is exceeded", "Choose a load that fits the remaining space or use another vehicle"],
                ],
              },
            },
          ],
        },
        {
          id: "uyarilar",
          title: "What causes a warning but does not block",
          blocks: [
            { shot: "trip-vehicle", alt: "Change vehicle / driver window with three warnings: body type, capacity and an approaching insurance date" },
            { list: ["A required document was never uploaded or awaits approval.", "A document expires soon or before the trip ends.", "The body type or tonnage the customer wants does not match the vehicle.", "The driver has leave awaiting approval.", "The driver’s assignment to the vehicle ends soon.", "The vehicle still appears on the road on a trip whose delivery date has passed. If it was delivered, update that trip."] },
            { info: "The validity of a document is checked against the day of the trip. You can open a trip in the future with a vehicle whose document will expire by then; the panel reminds you to renew it." },
          ],
        },
      ],
      related: ["document-compliance", "leaves", "vehicle-card"],
      keywords: "suitability check block warning conflict inspection leave capacity cannot assign trailer maintenance return date partial uygunluk",
    },
    {
      slug: "driver-dispatch",
      title: "Sending the plan to drivers",
      description: "Send the ready-made trip message over WhatsApp with one button and keep a record of who has been informed.",
      purpose: "Saves you from typing trip details for each driver and keeps a record of who was informed.",
      when: ["When the plan for the next day is final", "When you inform a driver about a new trip", "When you check who has not been informed yet"],
      who: "Planning, Operations, Manager and Company administrator",
      place: "Sefer planlama › Planı şoförlere ilet (Trip planning › Send the plan to drivers)",
      sections: [
        {
          id: "iletin",
          title: "Send the messages",
          blocks: [
            { steps: ["Choose the day or week in **Sefer planlama** (Trip planning).", "Click **Planı şoförlere ilet** (Send the plan to drivers). Trips on those dates that have not been sent yet are listed by driver.", "Click **WhatsApp’tan gönder** (Send with WhatsApp) on the driver’s row. WhatsApp opens the driver’s chat with the message already written.", "Press send in WhatsApp and return to the panel. The driver is ticked automatically.", "When all drivers are done, click the **iletildi işaretle** (mark as sent) button at the bottom. The trips move to **Şoföre iletildi** (Sent to driver)."] },
            { shot: "planning-dispatch", alt: "Send the plan to drivers window: drivers, their trips and the send with WhatsApp and copy buttons" },
            { p: "If you want to send the message by SMS or with another app, use **Kopyala** (Copy)." },
            { warning: "The panel does not send messages to drivers by itself; the message goes from your own WhatsApp. Marking a trip only records that you informed the driver." },
            { tip: "If the driver’s phone number is not on the [employee card](setup-employees), WhatsApp still opens, but you have to choose the person yourself." },
          ],
        },
        {
          id: "mesajda",
          title: "What does the message contain?",
          blocks: [
            { p: "All of a driver’s trips on those dates are in one message. For each trip it contains (the message itself is in Turkish):" },
            { list: ["Trip number, plate and trailer plate", "Loading and delivery: date, time, city and, if you entered it, the address", "Customer, customer reference and load details", "Return load and note for the driver, if any"] },
            { info: "The freight is not included in the message." },
          ],
        },
      ],
      related: ["trip-file", "planning"],
      keywords: "whatsapp message inform driver sms send copy şoför ilet",
    },
    {
      slug: "trip-file",
      title: "Trip file and steps",
      description: "Move a trip from loading to delivery with a single button and find everything in the same file.",
      purpose: "Keeps the details, documents, expenses, claims and history of a trip in one file. The button in the top right corner of the file always tells you the next step.",
      when: ["When you update the status of a trip", "When a customer asks “where is my load?”", "When you process documents and expenses after delivery"],
      who: "Operations and Planning; other roles can view",
      place: "Operasyon › Operasyon dosyaları › trip row (Operations › Trip files)",
      sections: [
        {
          id: "dosyayi-bulun",
          title: "Find the file",
          blocks: [
            { p: "**Operasyon dosyaları** (Trip files) lists all of your trips. Use the tabs to switch between active, late, awaiting documents and completed trips. In **Aktif seferler** (Active trips) the most urgent are at the top: first the late ones, then those to be delivered today and tomorrow. The icon on the right opens the card view." },
            { shot: "trips", alt: "Trip file list: trip, route, vehicle, status, documents and delivery columns" },
          ],
        },
        {
          id: "listeden",
          title: "Change the status without opening the file",
          blocks: [
            { list: ["**One trip:** click the status label on the row and choose the new status.", "**Many trips:** tick the rows and choose the new status from the **Durumu değiştir** (Change status) box that appears above the list."] },
            { shot: "trips-bulk", alt: "Three trips ticked in the trip files; change status and export selected above the list" },
            { p: "If some trips cannot be changed, you see which ones and why; the others are changed." },
          ],
        },
        {
          id: "bolumler",
          title: "Parts of the file",
          blocks: [
            { shot: "trip-road", alt: "File of a trip on the road with numbered markers on the next step button, other actions, tabs and the journey of the trip" },
            { legend: ["**Next step:** Moves the trip to the next status.", "**Other actions:** Edit details, change vehicle, copy and cancel. See [Changing, cancelling and reopening](trip-changes).", "**Tabs:** Documents, costs, closing, claims and activity.", "**Seferin yolculuğu (Journey of the trip):** Completed and pending steps."] },
            { p: "The column on the right shows the document status of the vehicle and driver, the profit summary and the person responsible for the file on every tab." },
          ],
        },
        {
          id: "adimlar",
          title: "Move the trip forward",
          blocks: [
            {
              table: {
                head: ["Button", "When do you click it?"],
                rows: [
                  ["Şoföre iletildi (Sent to driver)", "When the trip details have been sent to the driver"],
                  ["Yükleme başladı (Loading started)", "When the vehicle enters the loading point"],
                  ["Yola çıktı (Departed)", "When loading is finished and the vehicle leaves"],
                  ["Varış yaptı (Arrived)", "When the vehicle reaches the delivery point"],
                  ["Teslim edildi (Delivered)", "When the load has been handed over; you are asked for the date and time"],
                  ["Belgeleri tamamla (Complete documents)", "When a required document is missing; it opens the documents tab"],
                  ["Dosyayı kapat (Close file)", "When the documents are complete; the trip becomes ready to invoice. Usually not needed: the file [closes by itself](trip-closing#kapatin) when the last document is uploaded"],
                ],
              },
            },
            { shot: "trip-deliver", alt: "Window asking when the trip was delivered: delivery date and time" },
            { info: "Enter the delivery time correctly. The on-time delivery rate, driver performance and the report your customer sees are calculated from it." },
            { tip: "If you clicked the wrong step, correct it by clicking the right one under **Seferin yolculuğu** (Journey of the trip)." },
          ],
        },
        {
          id: "aktivite",
          title: "Leave notes and read the history",
          blocks: [
            { p: "The **Aktivite & yorumlar** (Activity & comments) tab shows who did what on the trip, and when. Only your team sees the notes you write in the field below; they do not appear in the customer portal." },
            { shot: "trip-activity", alt: "Activity and comments in the trip file: status changes, added documents and an internal comment" },
          ],
        },
      ],
      related: ["trip-documents", "trip-costs", "trip-closing"],
      keywords: "update status bulk status change delivered departed trip file tracking where operasyon dosyası",
    },
    {
      slug: "trip-documents",
      title: "Trip documents and POD",
      description: "Upload the delivery note, weighbridge ticket and proof of delivery; the panel tells you what is still missing.",
      purpose: "Collects the paperwork needed for invoicing in the trip’s file. You always know what is missing.",
      when: ["When the driver sends photos of the documents", "After delivery, before you close the file", "When a customer asks for the proof of delivery"],
      who: "Operations and Planning",
      place: "Trip file › Belgeler (Documents)",
      sections: [
        {
          id: "yukleyin",
          title: "Upload the documents",
          blocks: [
            { steps: ["Save the photos the driver sent on WhatsApp to your computer.", "In the trip file, open the **Belgeler** (Documents) tab and click **Belge yükle** (Upload document).", "Select **all the photos together**.", "Next to each photo, choose which document it is. If the panel can tell from the file name, or if only one document is missing, it fills this in itself.", "Click the upload button."] },
            { shot: "trip-documents-upload", alt: "Upload document window: three photos, each with its document type selected" },
            { list: ["If a document has several pages, choose the same document for all of them; the pages are kept together.", "For a document that is not in the list, choose **Başka bir belge** (Another document) and type its name.", "You can upload at most 30 files at a time."] },
            { shot: "trip-documents", alt: "Documents in the trip file: two of four required documents uploaded, weighbridge ticket and proof of delivery awaited" },
            { p: "The bar at the top shows how many of the required documents are complete. For a single document, the **Yükle** (Upload) button on its row is enough. Correct a wrong file with **Değiştir** (Replace)." },
          ],
        },
        {
          id: "son-belge",
          title: "The file closes when the last document arrives",
          blocks: [
            { p: "When you upload the last required document of a delivered trip, the file becomes **Tamamlandı** (Completed) by itself and joins the trips to invoice. For this, the freight must have been entered and you must have permission to approve trips. If one of these is missing, the file waits to be closed with the **Dosyayı kapat** (Close file) button." },
          ],
        },
        {
          id: "gerekmiyor",
          title: "If a document is not needed for this trip",
          blocks: [
            { p: "Click **Gerekmiyor** (Not needed) on the document’s row; it is then not required in this file only. If you change your mind, undo it with **Gerekli yap** (Make required)." },
            { p: "If a document is never needed, do not do this trip by trip; remove it from the [required documents](required-documents) setting." },
          ],
        },
        {
          id: "pod-gecikirse",
          title: "If the proof of delivery (POD) is late",
          blocks: [
            { p: "If the POD of a delivered trip does not arrive, the panel creates a task for the person responsible for the trip. When the POD is uploaded, the task is completed automatically." },
            { p: "If the customer has the document, send a [document request link](document-links): the customer uploads it without an account and you approve it." },
          ],
        },
      ],
      related: ["required-documents", "document-links", "trip-closing"],
      keywords: "pod delivery note weighbridge ticket cmr proof of delivery whatsapp photo missing paperwork bulk upload irsaliye",
    },
    {
      slug: "trip-costs",
      title: "Trip expenses",
      description: "Fuel, tolls, meals, accommodation… enter the expenses of a trip and see the profit instantly.",
      purpose: "Shows what a trip really earned. Expenses paid by the driver are also reflected in their advance account.",
      when: ["When the driver returns with receipts", "When the fuel or toll (HGS) statement arrives", "When you check whether a trip is profitable"],
      who: "Operations and Planning enter expenses; those with cost permission see the profit",
      place: "Trip file › Maliyet & kârlılık (Cost & profitability)",
      sections: [
        {
          id: "gider-ekleyin",
          title: "Add an expense",
          blocks: [
            { steps: ["In the trip file, open the **Maliyet & kârlılık** (Cost & profitability) tab.", "Click **Gider ekle** (Add expense).", "Choose the **Gider türü** (Expense type) and enter **Tutar** (Amount) and **Tarih** (Date).", "For fuel, enter **Litre** (Litres); the average consumption is calculated from it.", "Add a photo or PDF of the receipt with **Fiş ekle** (Add receipt). It is optional, but later it answers the question “what was this expense?”.", "If the driver paid from their own pocket or from the advance, tick **Şoför ödedi** (Paid by driver).", "Click **Gideri kaydet** (Save expense). For the next receipt, **Kaydet ve yeni ekle** (Save and add another) is faster."] },
            { shot: "trip-expense", alt: "Add expense window: expense type, amount, date, litres, description, an attached fuel receipt and the paid by driver option" },
          ],
        },
        {
          id: "ekstreden",
          title: "Do not type fuel and tolls one by one",
          blocks: [
            { p: "If you use a fuel card or HGS, upload the statement from your provider on the [Fleet & maintenance](vehicle-costs#ekstre) page. The panel assigns each row, by plate and day, to the trip that was on the road that day." },
          ],
        },
        {
          id: "kar",
          title: "Read the profit",
          blocks: [
            { shot: "trip-costs", alt: "Income and expense list of the trip: total income, total expenses and gross profit" },
            { p: "**Gross profit = freight − expenses entered.** If there is a return load, its freight is added to the income. If no expenses have been entered, no profit is calculated; instead of a misleading figure the panel shows **Gider girilmedi** (No expenses entered)." },
            { info: "You can add a receipt that arrives after the file is closed; there is no need to reopen it." },
          ],
        },
        {
          id: "sefer-mi-arac-mi",
          title: "Trip expense or vehicle cost?",
          blocks: [
            { p: "Only spending for that particular trip goes here: fuel on the road, bridges, the driver’s meals. Spending on the vehicle itself, such as service, tyres and insurance, is entered under [vehicle costs](vehicle-costs)." },
          ],
        },
      ],
      related: ["trip-closing", "trip-profitability", "vehicle-costs"],
      keywords: "expense cost fuel toll hgs bridge meal receipt photo profit margin litres statement gider",
    },
    {
      slug: "trip-closing",
      title: "Closing a trip and the advance account",
      description: "Enter the return mileage, check the driver’s advance account, close the file and send it to invoicing.",
      purpose: "Records the distance and average fuel consumption of the returning vehicle, shows the balance between you and the driver, and closes the file so that the trip can be invoiced.",
      when: ["When the vehicle returns from a trip", "When you settle the advance account with the driver", "Before you send the trip to invoicing"],
      who: "Operations; files are closed by those with approval permission",
      place: "Trip file › Sefer kapanışı (Trip closing)",
      before: ["To close the file, the trip must be **Teslim edildi** (Delivered).", "The [trip expenses](trip-costs) must be entered, with those paid by the driver marked."],
      sections: [
        {
          id: "km-yakit",
          title: "Enter the mileage",
          blocks: [
            { steps: ["In the trip file, open the **Sefer kapanışı** (Trip closing) tab.", "On the **Kilometre ve yakıt** (Mileage and fuel) card, **Çıkış km** (Departure km) is filled in from the vehicle card; correct it if it is different.", "Enter **Dönüş km** (Return km) and click **Kaydet** (Save). The return mileage is also written to the vehicle card."] },
            { shot: "trip-closing", alt: "Trip closing: distance travelled, average fuel consumption, fuel bought on the road, mileage, the driver’s advance account and shipment invoices" },
            { p: "The distance travelled and the average fuel consumption per 100 kilometres are calculated automatically. The average comes from the litres in the fuel expenses." },
            { tip: "If you want the exact consumption, also enter the fuel in the tank at departure and return. This is optional; if you leave it out, **Yaklaşık yakıt ortalaması** (Approximate fuel average) is shown." },
          ],
        },
        {
          id: "avans",
          title: "Settle the account with the driver",
          blocks: [
            { p: "Each driver has **one advance account** for all of their trips. The **Şoförün avans hesabı** (Driver’s advance account) card shows its current state: expenses paid by the driver are deducted from the advances automatically." },
            { steps: ["If you gave money for this trip, click **Avans ver** (Give advance) and enter the amount.", "Enter the receipts the driver brought as [expenses](trip-costs), marked **Şoför ödedi** (Paid by driver).", "Look at the amount left on the card: **Geri alınacak** (To be returned) means the driver still has money; **Ödenecek** (To be paid) means the driver spent their own.", "When the money changes hands, click **Hesabı kapat** (Settle account) and confirm the amount."] },
            { shot: "trip-settle", alt: "Settle advance account window: given, spent, amount to be returned and the button that settles the account" },
            { info: "You do not have to settle the account for every trip. The remaining money counts as the advance for the next one. If you received only part of it, enter that amount; the rest stays in the account." },
            { p: "You can see all of the driver’s movements on the [Advances](advances) tab." },
          ],
        },
        {
          id: "kapatin",
          title: "Close the file",
          blocks: [
            { p: "Usually you do not have to do anything: when the last required document of a delivered trip is uploaded, the file closes by itself, the trip becomes **Tamamlandı** (Completed) and joins the **Fatura & tahsilat › Faturalanacak seferler** (Invoicing & collections › Trips to invoice) list." },
            { p: "In the following cases the file stays open and you close it with the button in the top right corner:" },
            { list: ["**If the freight has not been entered:** enter the price with **Navlunu gir** (Enter freight), then click **Dosyayı kapat** (Close file). You can also close it without a price; the amount is then asked for when the invoice is prepared.", "**If the person who uploaded the last document has no approval permission:** someone who does clicks **Dosyayı kapat** (Close file).", "**If a document is missing:** the button says **Belgeleri tamamla** (Complete documents); upload the missing document or choose **Gerekmiyor** (Not needed)."] },
            { info: "You can still enter mileage, expenses and advances after the file is closed; there is no need to reopen it." },
          ],
        },
      ],
      related: ["trip-costs", "invoices", "advances"],
      keywords: "closing close file mileage fuel consumption average advance settle driver account kapanış avans",
    },
    {
      slug: "trip-changes",
      title: "Changing, cancelling and reopening",
      description: "Edit an open trip, change its vehicle, cancel it or reopen a closed file.",
      purpose: "Lets you update the file without breaking anything when plans change. Every change stays in the records together with its reason.",
      when: ["When the customer changes the date, address or load details", "When a vehicle breaks down or the driver changes", "When a trip is cancelled", "When you notice a mistake in a closed file"],
      who: "Operations and Planning; reopening is done by those with approval permission",
      place: "Trip file › the three dots in the top right corner",
      sections: [
        {
          id: "duzenleme",
          title: "Edit the details or change the vehicle",
          blocks: [
            { shot: "trip-menu", alt: "Other actions menu: edit details, change vehicle / driver, copy, cancel trip" },
            { list: ["**Bilgileri düzenle** (Edit details): route, dates, load, freight and addresses.", "**Araç / şoför değiştir** (Change vehicle / driver): when you choose a new vehicle, the [suitability check](vehicle-check) runs again. You can also change the driver for this trip only; the vehicle’s own assignment stays the same.", "**Teslim tarihini düzelt** (Correct delivery date): changes a wrong date on a delivered trip.", "**Navlunu gir** (Enter freight): appears on trips opened without a price.", "**Kopyala** (Copy): opens a new trip with the same customer and route; you choose the dates and the vehicle."] },
          ],
        },
        {
          id: "iptal",
          title: "Cancel a trip",
          blocks: [
            { steps: ["Choose **Seferi iptal et** (Cancel trip) from the menu.", "Enter the **İptal nedeni** (Reason for cancellation).", "If the load still has to be carried, tick **Yük planlamaya geri dönsün** (Return the load to planning); the load joins the waiting list again. This option appears for trips opened from a load request.", "Confirm with **Seferi iptal et** (Cancel trip)."] },
            { shot: "trip-cancel", alt: "Cancel trip window: reason for cancellation" },
            { p: "The vehicle and driver become free. The file is not deleted, but it leaves the income, report and invoice lists. If you cancelled it by mistake, choose **İptali geri al** (Undo cancellation) from the menu." },
          ],
        },
        {
          id: "yeniden-acma",
          title: "Reopen a closed file",
          blocks: [
            { p: "Choose **Dosyayı yeniden aç** (Reopen file) from the menu. The trip returns to **Teslim edildi** (Delivered), can be edited and leaves the trips to invoice. Close it again when you are done." },
            { warning: "If the trip is already in an invoice file, you first have to cancel that file under **Fatura & tahsilat** (Invoicing & collections)." },
          ],
        },
      ],
      related: ["trip-file", "vehicle-check", "invoices"],
      keywords: "cancel edit change vehicle change driver reopen undo copy enter freight iptal",
    },
    {
      slug: "international-trips",
      title: "International trips and return loads",
      description: "Enter customs and country details and follow the load the vehicle brings back in the same file.",
      purpose: "Keeps the customs details and the return load of an international trip together with the main trip; the income of both directions goes into the same profit.",
      when: ["When you carry loads abroad", "When the vehicle picks up another customer’s load on the way back"],
      who: "Operations and Planning",
      place: "Yeni sefer › Operasyon tipi: Uluslararası (New trip › Operation type: International)",
      sections: [
        {
          id: "uluslararasi",
          title: "Open an international trip",
          blocks: [
            { steps: ["In the **Yeni sefer** (New trip) window, enter the customer, cities and dates.", "Enter **Aracın tahmini dönüş tarihi** (Estimated return date of the vehicle); the vehicle appears busy until that day.", "Choose **Uluslararası** (International) as the **Operasyon tipi** (Operation type). The customs fields open with this choice.", "Enter **Gidiş navlunu** (Outbound freight).", "Enter the **Ülke güzergâhı** (Country route), for example TR-BG-RS-HU-AT-DE, the **Çıkış gümrüğü** (Customs of departure) and the **Varış gümrüğü** (Customs of arrival)."] },
            { shot: "trip-new-return", alt: "International trip: outbound freight, country route, customs offices, vehicle selection and the return load section" },
            { p: "Documents such as the CMR, TIR carnet and customs declaration are added to the file automatically." },
            { shot: "trip-international", alt: "International trip file: country route, customs of departure and arrival, estimated return" },
          ],
        },
        {
          id: "donus-yuku",
          title: "Add a return load",
          blocks: [
            { p: "You can fill in the **Dönüş yükü ekle** (Add return load) section when you open the trip, or later in the trip file. The return load has its **own customer** and its **own freight**; the receivable is recorded for that customer." },
            { info: "Outbound and return loads appear as separate rows in the list of trips to invoice; you invoice each customer for their own load." },
          ],
        },
        {
          id: "gecis-belgesi",
          title: "Do not forget the transit permits",
          blocks: [
            { p: "You can follow the yearly use of ECMT (UBAK), transit and bilateral permits on the [Transit permit quotas](permit-quotas) tab." },
          ],
        },
      ],
      related: ["first-trip", "permit-quotas", "trip-documents"],
      keywords: "abroad export import customs cmr tir carnet return load ecmt ubak uluslararası",
    },
  ],
};
