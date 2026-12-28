import type { GuideCategory } from "../types";

export const setup: GuideCategory = {
  id: "setup",
  title: "Setup",
  description: "Define your company, team, fleet and customers.",
  guides: [
    {
      slug: "setup-company",
      title: "Company details and logo",
      description: "Company name, tax, contact details and logo: the information used on the pages your customers see.",
      purpose: "Defines your company’s official details and logo. The quote page and the account statement sent to your customers are prepared with them.",
      when: ["When you set up the workspace for the first time", "When your address, phone number or company name changes", "Before you send your first quote or statement to a customer"],
      who: "Company administrator and Manager",
      place: "Ayarlar & kullanıcılar › Şirket bilgileri (Settings & users › Company details)",
      sections: [
        {
          id: "bilgileri-girin",
          title: "Enter the company details",
          blocks: [
            { steps: ["Open **Ayarlar & kullanıcılar** (Settings & users) at the bottom of the left menu; you arrive on the **Şirket bilgileri** (Company details) tab.", "Fill in **Şirket unvanı** (Company name), **Vergi dairesi** (Tax office), **Vergi numarası** (Tax number) and **Merkez adresi** (Head office address).", "Enter **Telefon** (Phone) and **E-posta** (Email). Your customers use these details on the quote page to reach you.", "If you have departments, list them under **Departmanlar** (Departments), separated by commas; you choose from this list when you add an employee.", "Click **Değişiklikleri kaydet** (Save changes)."] },
            { shot: "settings-company", alt: "Settings page with the company details form, company logo and department list" },
          ],
        },
        {
          id: "logo",
          title: "Add your logo",
          blocks: [
            { p: "Upload your logo from the **Firma logosu** (Company logo) card. It appears at the top of the quotes and account statements you send to your customers." },
            { shot: "settings-logo", alt: "Company logo card with the change logo and remove buttons" },
            { list: ["It must be a PNG, JPG or WEBP file of no more than 2 MB.", "A logo with a transparent or white background gives the best result."] },
          ],
        },
      ],
      related: ["required-documents", "quotes", "setup-users"],
      keywords: "company name tax address logo department letterhead",
    },
    {
      slug: "setup-users",
      title: "Inviting users and roles",
      description: "Invite the office team and open only the screens each person needs.",
      purpose: "Determines who can enter the panel and what they can see and change. Permissions belong to the role, not the person; you only need to choose the right role.",
      when: ["When you bring the office team into the system", "When someone’s job changes", "When you end the access of someone who has left"],
      who: "Company administrator",
      place: "Ayarlar & kullanıcılar › Kullanıcılar & roller (Settings & users › Users & roles)",
      sections: [
        {
          id: "davet-etme",
          title: "Invite a user",
          blocks: [
            { steps: ["Click **Kullanıcı davet et** (Invite user).", "Enter the **E-posta adresi** (Email address); you can add the full name (**Ad soyad**) too.", "Choose a role (**Rol**).", "Click **Davet oluştur** (Create invitation)."] },
            { shot: "user-invite", alt: "Window for inviting a user to your team: email, full name and role" },
            { p: "The person appears in the list as **Davet edildi** (Invited) and becomes **Aktif** (Active) once they accept. You can extend a pending invitation with **Yenile** (Renew), or close it with **Daveti iptal et** (Cancel invitation) if you sent it by mistake." },
            { shot: "users", alt: "User list: roles, last sign-in, status and deactivate buttons" },
            { info: "Pending invitations also count towards the number of office users in your plan. Drivers and customer portal users do not." },
          ],
        },
        {
          id: "roller",
          title: "Choose the right role",
          blocks: [
            {
              table: {
                head: ["Role", "Who is it for?", "What can they do?"],
                rows: [
                  ["Şirket yöneticisi (Company administrator)", "Company owner, general manager", "Everything, including users, roles and the plan"],
                  ["Müdür (Manager)", "Operations or administrative manager", "All modules and company settings, except users and the plan"],
                  ["Operasyon (Operations)", "The team that runs the trips", "Planning, trips, tasks, claims, announcements; uploads documents but does not approve them"],
                  ["Planlama (Planning)", "The person matching vehicles and loads", "Planning board, opening and editing trips"],
                  ["Filo (Fleet)", "Fleet supervisor", "Vehicles, maintenance, costs and documents (including approval)"],
                  ["Kalite (Quality)", "Quality supervisor", "Audits, non-conformities, training and documents (including approval)"],
                  ["Satış (Sales)", "Account manager", "Customer cards, quotes, rates; opening trips"],
                  ["Finans (Finance)", "Accounting, finance", "Costs, invoices, collections, account balances, vehicle costs"],
                  ["İK (HR)", "Human resources", "Employees, leave, advances; uploading documents"],
                  ["Salt okunur (Read-only)", "Consultant, business partner", "Sees everything, changes nothing"],
                  ["Dış kullanıcı (External user)", "Your customer’s representative", "Only the customer portal, and only their own records"],
                ],
              },
            },
            { p: "If none of the ready-made roles fits, you can copy one and create your own. See [Creating a custom role](custom-roles)." },
          ],
        },
        {
          id: "degistirme",
          title: "Change a role or end access",
          blocks: [
            { list: ["To change a role, choose the new one from the role box on the user’s row and confirm.", "To end access, click **Pasifleştir** (Deactivate). The person can no longer sign in; everything they did and recorded stays as it is.", "If they come back, reactivate them from the same row."] },
            { warning: "You cannot change your own role or status. The workspace must always have at least one active company administrator." },
          ],
        },
      ],
      related: ["custom-roles", "setup-employees", "portal-users"],
      keywords: "permission access role invite add user deactivate staff yetki rol",
    },
    {
      slug: "custom-roles",
      title: "Creating a custom role",
      description: "Copy a ready-made role and build your own set of permissions by module and action.",
      purpose: "Creates a role in which you choose the permissions one by one, for jobs the ready-made roles do not cover.",
      when: ["When one person does the work of two roles", "When someone should do only a certain action (for example upload documents but not delete them)", "When you want to give approval permission to a separate person"],
      who: "Company administrator",
      place: "Ayarlar & kullanıcılar › Kullanıcılar & roller › Roller & yetkiler (Settings & users › Users & roles › Roles & permissions)",
      sections: [
        {
          id: "kopyalayin",
          title: "Copy the closest role",
          blocks: [
            { p: "System roles cannot be changed, only copied. That way the ready-made roles always remain a reliable starting point." },
            { steps: ["In the **Roller & yetkiler** (Roles & permissions) list, click **Kopyala** (Copy) on the row of the role closest to the job.", "Give it a name (**Rol adı**).", "In the table, tick the actions allowed for each module.", "Save the role; it now appears in the list when you invite users or change roles."] },
            { shot: "roles", alt: "Roles and permissions list: system roles, data scope, number of permissions and copy buttons" },
          ],
        },
        {
          id: "islemler",
          title: "What do the actions mean?",
          blocks: [
            { shot: "role-editor", alt: "Custom role window: permission table with modules in rows and actions in columns" },
            {
              table: {
                head: ["Action", "Meaning"],
                rows: [
                  ["Görüntüle (View)", "Can open the module and read its records. The basis of all other actions."],
                  ["Oluştur (Create)", "Can add new records."],
                  ["Düzenle (Edit)", "Can change existing records."],
                  ["Sil / arşivle (Delete / archive)", "Can move a record to the archive."],
                  ["Onayla (Approve)", "Can complete steps that need approval, such as documents, leave, tasks and closing files."],
                  ["Dışa aktar (Export)", "Can download the list."],
                  ["Yönet (Manage)", "Can carry out management actions that count as settings."],
                ],
              },
            },
            { warning: "You cannot give a role more permissions than you have yourself. A role with users or pending invitations cannot be deleted; give those people another role first." },
          ],
        },
      ],
      related: ["setup-users", "activity-log"],
      keywords: "permission matrix custom role approval permission özel rol",
    },
    {
      slug: "required-documents",
      title: "Required documents",
      description: "Decide once which document is needed for which trip, vehicle and driver.",
      purpose: "Missing paperwork is no longer left to memory. You set the list once, and the panel shows what is missing in every trip file, vehicle and driver.",
      when: ["During setup, before your first trip", "When you start a new type of transport (ADR, refrigerated, international)", "When a customer starts asking for an extra document"],
      who: "Company administrator and Manager",
      place: "Ayarlar & kullanıcılar › Zorunlu belgeler (Settings & users › Required documents)",
      sections: [
        {
          id: "belirleyin",
          title: "Set the lists",
          blocks: [
            { steps: ["Open the **Zorunlu belgeler** (Required documents) tab.", "On the **Operasyon dosyası** (Trip file) card, check the documents needed for each trip type.", "To add one, type the document name and press **Enter**; to remove one, click the cross on its tag.", "On the **Araç, dorse ve şoför** (Vehicle, trailer and driver) card, edit in the same way what must exist for every tractor unit and truck (**Her çekici ve kamyonda**), every trailer (**Her dorsede**) and every driver (**Her şoförde**)."] },
            { shot: "required-documents", alt: "Required documents setting: trip documents by operation type; vehicle, trailer and driver documents" },
          ],
        },
        {
          id: "hazir-listeler",
          title: "Lists that come ready-made",
          blocks: [
            {
              table: {
                head: ["Where?", "Ready-made documents"],
                rows: [
                  ["Domestic · Full and partial loads", "Sevk irsaliyesi (Delivery note), Kantar fişi (Weighbridge ticket), Yükleme tutanağı (Loading report), Teslimat kanıtı (Proof of delivery, POD)"],
                  ["International", "Navlun sözleşmesi (Freight contract), CMR, TIR karnesi (TIR carnet), Gümrük beyannamesi (Customs declaration), Teslimat kanıtı (Proof of delivery, POD)"],
                  ["ADR · Dangerous goods", "Sevk irsaliyesi (Delivery note), ADR taşıma evrakı (ADR transport document), Kantar fişi (Weighbridge ticket), Teslimat kanıtı (Proof of delivery, POD)"],
                  ["Refrigerated · Cold chain", "Sevk irsaliyesi (Delivery note), Sıcaklık kaydı (Temperature record), Kantar fişi (Weighbridge ticket), Teslimat kanıtı (Proof of delivery, POD)"],
                  ["Every tractor unit and truck", "Muayene (Inspection), Trafik sigortası (Motor liability insurance)"],
                  ["Every trailer", "Muayene (Inspection)"],
                  ["Every driver", "Ehliyet (Driving licence), SRC (Professional driver certificate)"],
                ],
              },
            },
            { p: "These are suggestions to start with; add or remove documents to suit your work." },
          ],
        },
        {
          id: "etkisi",
          title: "What does it change in the panel?",
          blocks: [
            {
              list: [
                "**Trip file:** The file does not close until its documents are complete or marked “Gerekmiyor” (Not needed).",
                "**Vehicle, trailer and driver:** Missing documents are listed on the **Belge & uyum › Eksik belgeler** (Documents & compliance › Missing documents) tab, and you are warned when planning a trip.",
                "**Service vehicles:** They carry no loads, so this list does not apply to them.",
              ],
            },
            { info: "A change applies to newly opened trips. Open files keep the list from the day they were opened." },
            { tip: "Keep **POD** in the name of the proof of delivery. The panel recognises the delivery document by this name: it creates the reminder task and makes the document available for download in the customer portal." },
          ],
        },
      ],
      related: ["upload-documents", "trip-documents", "expiring-documents"],
      keywords: "paperwork template delivery note registration inspection insurance licence src psychometric pod cmr adr trailer zorunlu belgeler",
    },
    {
      slug: "notifications",
      title: "Notification preferences",
      description: "Choose which topics send notifications and emails to your team.",
      purpose: "Tells the right people about important events automatically and lets you switch off the unimportant ones.",
      when: ["During setup", "When the team says it receives too many or too few notifications", "When managers want a morning summary by email"],
      who: "Company administrator and Manager",
      place: "Ayarlar & kullanıcılar › Bildirimler (Settings & users › Notifications)",
      sections: [
        {
          id: "secin",
          title: "Switch topics on or off",
          blocks: [
            { p: "The switch next to each topic turns it on or off for the whole company. A notification goes to the people who are allowed to see the topic; nobody is notified about a topic you switch off." },
            { shot: "notification-settings", alt: "Notification preferences: documents, trips, tasks, approval requests, quote answers and other topics" },
            {
              table: {
                head: ["Topic", "When does it notify you?"],
                rows: [
                  ["Belgeler (Documents)", "When a document is about to expire, has expired, awaits approval or arrives from a customer"],
                  ["Seferler (Trips)", "When the paperwork of a delivered trip is still incomplete"],
                  ["Görevler (Tasks)", "When a task is assigned to you or becomes overdue"],
                  ["Onay talepleri (Approval requests)", "When a record that needs approval, such as leave, is created"],
                  ["Teklif yanıtları (Quote answers)", "When a customer accepts or rejects a quote"],
                  ["Hasar & şikâyet (Claims & complaints)", "When a new file is opened and when the response time runs out"],
                  ["Araç bakımı (Vehicle maintenance)", "When a service date or mileage is approaching"],
                  ["Alacak & borç vadesi (Receivable & payable due dates)", "When a collection or payment falls due and when it becomes overdue"],
                  ["Haftalık raporlar (Weekly reports)", "When a scheduled report is ready"],
                  ["Duyurular (Announcements)", "When a new announcement is published"],
                ],
              },
            },
          ],
        },
        {
          id: "gunluk-ozet",
          title: "Daily summary by email",
          blocks: [
            { p: "This option is off by default. If you switch it on, the day’s trips, documents and tasks are gathered in one email every weekday morning and sent to those who can approve tasks. It suits managers who want to prepare for the day without opening the panel." },
          ],
        },
      ],
      related: ["navigation", "automation", "announcements"],
      keywords: "notification email mail daily summary alert due date reminder bildirim",
    },
    {
      slug: "setup-employees",
      title: "Employees and drivers",
      description: "Add your drivers and office team; vehicle, document and leave tracking all build on these records.",
      purpose: "Keeps a card for everyone who works in the company. You need an employee record before you can assign a driver to a vehicle, track documents or enter leave and advances.",
      when: ["During setup, before you add the vehicles", "When a new driver or office employee starts", "When a phone number, job or SRC certificate changes"],
      who: "Company administrator, Manager and HR",
      place: "Çalışanlar & İK › Çalışanlar (Employees & HR › Employees)",
      sections: [
        {
          id: "ekleyin",
          title: "Add an employee",
          blocks: [
            { steps: ["Click **Çalışan ekle** (Add employee).", "Enter the full name (**Ad soyad**) and choose the **Rol** (Role): driver, office employee, manager or company administrator.", "Enter **Telefon** (Phone) and **İşe giriş tarihi** (Start date).", "For a driver, choose the type of **SRC belgesi** (SRC certificate) and, if there is one, the **Atanan araç** (Assigned vehicle). For an office employee, choose the **Departman** (Department) from the list; departments are defined in [Company details](setup-company).", "Click **Kaydı oluştur** (Create record)."] },
            { shot: "employee-add", alt: "Add employee window: full name, role, phone, start date, assigned vehicle and SRC certificate" },
            { tip: "Enter the driver’s phone number in full. It is the number you will use when you send the trip plan." },
          ],
        },
        {
          id: "fark",
          title: "An employee is not the same as a user",
          blocks: [
            { p: "A **Çalışan** (Employee) is a personnel record and does not sign in to the panel. A **Kullanıcı** (User) is a person who signs in with an email address and password. Someone from the office team is added as an employee and also [invited as a user](setup-users). Drivers are only employees." },
          ],
        },
        {
          id: "liste",
          title: "Read the list",
          blocks: [
            { shot: "people", alt: "Employee list: assigned vehicle, document and contact details, status" },
            { p: "The boxes at the top show the number of active employees, those on a trip today, drivers without a vehicle, and drivers with expired or missing documents. Click a row to open the card, which also contains training and history." },
            { shot: "employee-card", alt: "Driver card: role, phone, assigned vehicle, SRC certificate, training and leaving the company" },
          ],
        },
      ],
      related: ["setup-vehicles", "upload-documents", "leaves", "offboarding"],
      keywords: "staff add driver start date src department employee card şoför çalışan",
    },
    {
      slug: "setup-vehicles",
      title: "Vehicles",
      description: "Add your tractor units, trucks, trailers and service vehicles and assign their drivers.",
      purpose: "Defines your fleet. Trip planning, document tracking, maintenance and vehicle costs all run on these cards.",
      when: ["During setup, after you add the drivers", "When a new vehicle joins the fleet", "When a vehicle gets a different driver"],
      who: "Company administrator, Manager and Fleet",
      place: "Filo & bakım › Araçlar (Fleet & maintenance › Vehicles)",
      before: ["[Add your drivers](setup-employees); you choose them from a list when you create a vehicle."],
      sections: [
        {
          id: "ekleyin",
          title: "Add a vehicle",
          blocks: [
            { steps: ["Click **Araç ekle** (Add vehicle).", "Enter the **Plaka** (Plate) and choose the **Araç tipi** (Vehicle type): **Çekici** (Tractor unit), **Kamyon** (Truck), **Dorse** (Trailer) or **Hizmet aracı** (Service vehicle).", "Enter **Marka / model** (Make / model) and **Model yılı** (Model year). For a load vehicle, add **Kasa / dorse tipi** (Body / trailer type) and **Kapasite** (Capacity); planning compares them with the body type and tonnage the load needs.", "Enter the current mileage (**Güncel kilometre**); maintenance tracking starts from here.", "For a tractor unit, choose the **Dorse** (Trailer) attached to it; if the trailer is not recorded yet, you can attach it later.", "Choose the **Şoför** (Driver). If the assignment is temporary, enter **Atama bitiş tarihi** (Assignment end date); leave it empty for no end date.", "Click **Kaydı oluştur** (Create record)."] },
            { shot: "vehicle-add", alt: "Add vehicle window: plate, vehicle type, body type, make, capacity, mileage, trailer and driver" },
            { tip: "If your fleet is in an Excel file, do not add vehicles one by one; [import your list](setup-data-import)." },
          ],
        },
        {
          id: "dorse",
          title: "Add the trailers",
          blocks: [
            { p: "Every trailer is a vehicle record with its own plate, so its inspection, maintenance and costs are tracked separately." },
            { steps: ["Click **Araç ekle** (Add vehicle) and choose **Dorse** (Trailer) as the **Araç tipi** (Vehicle type).", "Enter the **Kasa / dorse tipi** (Body / trailer type) and **Kapasite** (Capacity). You are not asked for a driver or mileage.", "Click **Kaydı oluştur** (Create record).", "To attach it, open the tractor unit’s card and choose the trailer. See [Vehicle card](vehicle-card#dorse)."] },
            { list: ["The load travels in the trailer, so planning reads the body type and capacity from the attached trailer.", "A trailer is not assigned to a trip on its own; it goes with its tractor unit.", "Trailers **do not count** towards the vehicle limit of your plan."] },
          ],
        },
        {
          id: "liste",
          title: "Read the list",
          blocks: [
            { shot: "fleet", alt: "Vehicle list: type, capacity and trailer, assigned employee, mileage, status and next service" },
            { p: "The boxes at the top count vehicles on the road and in maintenance, and vehicles with expired or missing documents. The **Durum** (Status) column updates itself from the trips: **Müsait** (Available), **Yüklemede** (Loading), **Yolda** (On the road). You choose **Bakımda** (In maintenance) yourself; no trip can be assigned to a vehicle in maintenance. Documents that are about to expire or have expired appear in the same column. If the driver’s assignment is temporary, its end date is below the driver’s name." },
          ],
        },
        {
          id: "siradaki",
          title: "Next step: documents",
          blocks: [
            { p: "A newly added vehicle has no required documents yet, so it appears in the **Eksik belgeler** (Missing documents) list. [Upload its documents or import the dates from Excel](upload-documents); otherwise you will be warned when you plan a trip." },
          ],
        },
      ],
      related: ["upload-documents", "vehicle-card", "maintenance"],
      keywords: "add vehicle plate tractor truck trailer body fleet assign driver araç",
    },
    {
      slug: "setup-customers",
      title: "Customers",
      description: "Create the customer cards you need for trips, quotes and invoices.",
      purpose: "Defines the companies whose loads you carry. Trips, quotes, rates, invoices and account balances are all linked to the same card.",
      when: ["During setup", "When you start working with a new company", "When the customer’s contact person, phone number or email changes"],
      who: "Company administrator, Manager and Sales",
      place: "Müşteri & teklif › Müşteriler (Customers & quotes › Customers)",
      sections: [
        {
          id: "ekleyin",
          title: "Add a customer",
          blocks: [
            { steps: ["Click **Müşteri ekle** (Add customer).", "Enter the **Firma adı** (Company name) and the contact person (**Yetkili**).", "Enter **Yetkili e-posta** (Contact email). The customer answers your quotes with a code sent to this address.", "Add **Vergi numarası** (Tax number), **Telefon** (Phone), **Sektör** (Industry) and **Ülke** (Country).", "Click **Kaydı oluştur** (Create record)."] },
            { shot: "customer-add", alt: "Add customer window: company name, industry, tax number, contact person, email, phone and country" },
            { tip: "If you are allowed to add customers, you can also do it while opening a trip: the **Yeni müşteri** (New customer) row at the bottom of the customer list opens the same window." },
          ],
        },
        {
          id: "liste",
          title: "Read the list",
          blocks: [
            { shot: "customers", alt: "Customer list: code, contact person, country, status and turnover of the last 30 days" },
            { p: "The list is sorted by turnover over the last 30 days; the company you work with most is at the top. Click a row to open the [customer card](customer-card)." },
          ],
        },
      ],
      related: ["customer-card", "tariffs", "setup-data-import"],
      keywords: "add customer company contact tax number müşteri",
    },
    {
      slug: "setup-data-import",
      title: "Bulk data import",
      description: "Upload your Excel file as it is: customers, vehicles, employees, document dates, fuel and toll statements.",
      purpose: "Lets you upload the list you already use instead of typing records one by one. It matches the column names for you, adds new records and updates existing ones.",
      when: ["During setup, if your lists are in Excel", "When you move to Seferhane from another program", "When many vehicles or people join at once", "When you update mileages or document dates in bulk"],
      who: "Anyone allowed to add records in the module; updating existing records also needs edit permission",
      place: "İçe aktar (Import) in the customer, vehicle, employee and Belge & uyum (Documents & compliance) lists",
      sections: [
        {
          id: "aktarin",
          title: "Import your list",
          blocks: [
            { steps: ["Click **İçe aktar** (Import) in the list you need.", "Drop your Excel (.xlsx, .xls) or CSV file into the window. There is no need to move it into a template or rename the columns.", "The panel checks the file straight away. It shows how many records will be added, how many will be updated and which rows cannot be imported, with the reason.", "Save with the **İçe aktar** (Import) button. Rows with errors are skipped and the rest are imported."] },
            { shot: "import", alt: "Import vehicles window: file drop area and link to an empty template" },
            { shot: "import-check", alt: "Check result: 3 vehicles to add, 6 to update, and 1 row that cannot be imported with its reason" },
            { tip: "Get the rows that could not be imported as a separate file with **Bu satırları indir** (Download these rows), correct them and upload only those again." },
          ],
        },
        {
          id: "sutunlar",
          title: "Check the columns",
          blocks: [
            { p: "The panel recognises columns by name: common Turkish headings such as “Plaka no” (Plate no.), “Sürücü adı soyadı” (Driver’s full name) and “Güncel km” (Current mileage) are matched automatically. Open the **… sütun eşleşti** (… columns matched) row to see what each column in your file corresponds to." },
            { shot: "import-columns", alt: "Column matching table: column in the file, sample value and its equivalent in Seferhane" },
            { list: ["If a column is matched wrongly or left empty, choose its equivalent from the list; if you do not want to import it, leave it as **Kullanma** (Do not use).", "If a required piece of information is not in your file, the window asks for it once. For example, if all vehicles are tractor units, just choose “Çekici” (Tractor unit) for **Tür** (Type); the value is written only to newly added records."] },
            {
              table: {
                head: ["List", "What is imported?"],
                rows: [
                  ["Customers", "Company name, industry, tax number, contact person, email, phone, country"],
                  ["Vehicles", "Plate, make / model, year, type, body type, capacity, ownership, mileage, driver, trailer plate"],
                  ["Employees", "Full name, job, phone, email, start date, department, SRC, vehicle plate"],
                  ["Document dates", "The plate for vehicles, the full name for drivers; next to it, one expiry date column per document (inspection, insurance, driving licence…)"],
                  ["Fuel and toll (HGS) statement", "Plate, date, time and amount. See [Vehicle costs](vehicle-costs#ekstre)"],
                ],
              },
            },
          ],
        },
        {
          id: "ne-olur",
          title: "What happens to existing records?",
          blocks: [
            { list: ["**The same record is not created twice.** If the plate, company or employee already exists, its details are updated from the file.", "**An empty cell does not erase information.** Only filled cells are written; to update all mileages, a plate column and a mileage column are enough.", "**Trailer plate:** if it is not recorded yet, a new trailer is created with that plate and attached to its tractor unit.", "**The later document date is kept.** If the panel has a document with a later expiry date, the older date in the file does not replace it."] },
          ],
        },
        {
          id: "belge-tarihleri",
          title: "If the document dates are in the same file",
          blocks: [
            { p: "In vehicle and driver lists, dates such as inspection, insurance and driving licence are often in the neighbouring columns. When the panel sees them, it says **Bu dosyada belge tarihleri de var** (This file also contains document dates). After you import the list, click **Onları da aktar** (Import them too); there is no need to choose the same file again." },
            { p: "If you only want to import dates, use **Belge & uyum › İçe aktar** (Documents & compliance › Import). The empty template comes with your recorded vehicles or drivers already filled in; add the dates and upload it." },
          ],
        },
        {
          id: "bilinmesi-gerekenler",
          title: "Good to know",
          blocks: [
            { list: ["A file can contain at most **2,000 rows**; for statements the limit is **20,000 rows**.", "If you have no list, start with the **Boş şablonu indirin** (Download the empty template) link in the window.", "Trips, rates, manually entered vehicle costs and opening balances are not imported from files; they are entered in the panel."] },
            { tip: "Import the employees first and then the vehicles. Driver names in the vehicle list are matched with the recorded employees and the assignments are made automatically." },
          ],
        },
      ],
      related: ["setup-employees", "setup-vehicles", "setup-customers", "vehicle-costs"],
      keywords: "excel csv import bulk upload template data migration xlsx column matching list içe aktar",
    },
    {
      slug: "upload-documents",
      title: "Uploading vehicle and driver documents",
      description: "Registration, inspection, insurance, driving licence, SRC… upload them with an expiry date or import the dates from Excel, and let the panel do the tracking.",
      purpose: "Keeps documents in one place and tracks their expiry dates. It prevents a trip from starting by mistake with an expired document.",
      when: ["During setup, after you add vehicles and drivers", "When a new vehicle or driver arrives", "When a document is renewed"],
      who: "Company administrator, Manager, Fleet, Quality; Operations and HR upload documents that then await approval",
      place: "Belge & uyum › Belge yükle (Documents & compliance › Upload document)",
      before: ["Set the list of [required documents](required-documents).", "Create the vehicle and driver records."],
      sections: [
        {
          id: "yukleyin",
          title: "Upload the document",
          blocks: [
            { steps: ["In **Belge & uyum** (Documents & compliance), click **Belge yükle** (Upload document).", "Enter the **Belge adı** (Document name). Use the same name as in the required list (for example “Muayene”, inspection), so that it leaves the missing list.", "Choose the **Belge sahibi** (Document owner): vehicle, driver, company, customer contract or operation; then select the plate, driver or customer.", "Enter the **Bitiş tarihi** (Expiry date). If the document does not expire, tick **Süresiz belge** (No expiry date).", "Choose the **Sorumlu** (Responsible person), so it is clear who will deal with it when the date approaches.", "Choose the file or drop it into the window, and click **Belgeyi yükle** (Upload the document)."] },
            { shot: "document-upload", alt: "Upload document window: document name, owner, plate, expiry date, responsible person and file area" },
            { p: "You can upload PDF, JPG, PNG, WEBP and HEIC files; a photo taken with a phone is enough." },
          ],
        },
        {
          id: "kisayol",
          title: "The fastest way: the missing documents tab",
          blocks: [
            { p: "The **Eksik belgeler** (Missing documents) tab shows row by row what is missing for which vehicle or driver. The **Yükle** (Upload) button on the row opens the window with the document name and owner filled in; you only add the date and the file." },
            { shot: "documents-missing", alt: "Missing documents tab: the upload button for a missing SRC certificate and a psychometric report awaiting approval" },
          ],
        },
        {
          id: "excelden",
          title: "If the dates are in Excel: import them in bulk",
          blocks: [
            { p: "You can start tracking without uploading hundreds of documents one by one. Once the expiry dates are imported, expiry tracking, alerts and planning checks work immediately; you add the document files later." },
            { steps: ["In **Belge & uyum** (Documents & compliance), click **İçe aktar** (Import).", "Choose **Araçlar** (Vehicles) or **Şoförler** (Drivers).", "Drop your list: a plate (or full name) on each row, with the expiry dates of the documents next to it. If you have no list, download the empty template; your vehicles and drivers are already in it.", "Check the result and import."] },
            { info: "If the panel has a document with a later date, the date in the file does not replace it. Details: [Bulk data import](setup-data-import)." },
          ],
        },
        {
          id: "onay",
          title: "Why is the document I uploaded “Onay bekliyor” (Awaiting approval)?",
          blocks: [
            { p: "If you are allowed to approve documents, a document you upload is valid immediately. If not, it goes to **Onay bekliyor** (Awaiting approval) and does not count as valid until it is approved. See [Tracking, renewing and approving documents](document-compliance)." },
          ],
        },
      ],
      related: ["document-compliance", "expiring-documents", "vehicle-check"],
      keywords: "upload paperwork registration inspection insurance licence src expiry date photo excel import dates belge yükle",
    },
  ],
};
