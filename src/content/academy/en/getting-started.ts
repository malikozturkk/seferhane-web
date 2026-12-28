import type { GuideCategory } from "../types";

export const gettingStarted: GuideCategory = {
  id: "getting-started",
  title: "Getting started",
  description: "How Seferhane works, your first sign-in and the main parts of the panel.",
  guides: [
    {
      slug: "what-is-seferhane",
      title: "What is Seferhane and how does it work?",
      description: "The path a load follows in the panel from request to payment, and what each module does.",
      purpose: "Seferhane brings your trips, documents, fleet, customers and money together in one panel. Each piece of information is entered once and appears by itself wherever it is needed.",
      when: ["When you start using the panel for the first time", "When you explain the system to someone new on the team", "When you want to find out which module a job belongs to"],
      who: "Everyone who uses the panel",
      place: "The whole panel",
      sections: [
        {
          id: "bir-yukun-yolculugu",
          title: "The journey of a load through the panel",
          blocks: [
            { p: "Almost every job in Seferhane moves along the same line. Once you know this order, you also know what to do on each screen." },
            {
              steps: [
                "**Quote:** You give the customer a price and they accept it on their own page. See [Preparing and sending a quote](quotes).",
                "**Planning:** The load joins the waiting loads or is assigned straight to a vehicle. See [Trip planning board](planning).",
                "**Trip file:** The file opens once the assignment is made; loading, transit and delivery steps are recorded here. See [Trip file and steps](trip-file).",
                "**Expenses:** Fuel, tolls (HGS) and the driver’s expenses are entered; what the driver paid is deducted from their advance account. See [Trip expenses](trip-costs).",
                "**Documents and closing:** The delivery note, weighbridge ticket and proof of delivery (POD) are uploaded. With the last document the file closes by itself. See [Trip documents and POD](trip-documents).",
                "**Invoice:** The closed trip joins the list of trips to invoice, and an invoice file is prepared. See [Preparing an invoice file](invoices).",
                "**Collection:** The receivable is posted to the customer’s account and closed when the payment arrives. See [Tracking collections](collections).",
              ],
            },
          ],
        },
        {
          id: "moduller",
          title: "Which job belongs to which module?",
          blocks: [
            { p: "The left menu is divided into six groups. You only see the modules that your role and your plan give you access to." },
            {
              table: {
                head: ["Group", "Modules", "What happens here?"],
                rows: [
                  ["Operasyon (Operations)", "Genel bakış (Overview), Sefer planlama (Trip planning), Operasyon dosyaları (Trip files)", "Summary of the day, matching vehicles and loads, following trips"],
                  ["Uyum & belge (Compliance & documents)", "Belge & uyum (Documents & compliance), Kalite & denetim (Quality & audits)", "Vehicle, driver and company documents; audits, non-conformities and training"],
                  ["Kaynaklar (Resources)", "Filo & bakım (Fleet & maintenance), Çalışanlar & İK (Employees & HR)", "Vehicle and trailer cards, maintenance, costs; employees, leave and advance accounts"],
                  ["Ticari (Commercial)", "Müşteri & teklif (Customers & quotes), Maliyet & kârlılık (Cost & profitability), Fatura & tahsilat (Invoicing & collections), Cari hesaplar (Account balances)", "Customer relations, prices, profit and money"],
                  ["Yönetim (Management)", "Görev & iş akışı (Tasks & workflow), Hasar & şikâyet (Claims & complaints), Duyurular (Announcements), Raporlar & analitik (Reports & analytics), Otomasyon (Automation), Müşteri portalı (Customer portal)", "The team’s work, solving problems, reporting"],
                  ["Sistem (System)", "Ayarlar & kullanıcılar (Settings & users)", "Company details, users, required documents, plan"],
                ],
              },
            },
          ],
        },
        {
          id: "temel-kurallar",
          title: "Four rules that apply on every screen",
          blocks: [
            {
              list: [
                "**Records are not deleted.** Documents are archived, trips are cancelled, employees become “Ayrıldı” (Left). The history always stays in place.",
                "**Money movements are reversed, not edited.** If a payment was entered incorrectly, you reverse it and enter the right one; both stay in the records.",
                "**Every action leaves a trace.** The [activity log](activity-log) shows who changed what, and when.",
                "**Drivers are not users.** They send photos and information to the office, for example over WhatsApp, and the office team adds them to the file.",
              ],
            },
            { info: "Seferhane prepares the invoice but does not issue it. The official invoice is still issued in your own accounting software (ERP)." },
          ],
        },
      ],
      related: ["step-by-step-setup", "navigation", "glossary"],
      keywords: "introduction overview workflow process modules",
    },
    {
      slug: "step-by-step-setup",
      title: "Step-by-step setup",
      description: "The right order of work, from an empty workspace to your first trip.",
      purpose: "If you set things up in the right order, vehicles, drivers, customers and required documents are ready when you open your first trip, and you never have to go back a screen.",
      when: ["When you are new to Seferhane", "When a workspace is opened for a new company", "When you check for setup steps that were missed"],
      who: "Company administrator",
      place: "Ayarlar & kullanıcılar (Settings & users), Çalışanlar & İK (Employees & HR), Filo & bakım (Fleet & maintenance), Müşteri & teklif (Customers & quotes)",
      before: ["Your tax number, address and company logo", "Your vehicle, trailer and driver lists; you can use your Excel files as they are", "A list of inspection, insurance and driving licence expiry dates", "A list of the customers you work with"],
      sections: [
        {
          id: "sirket",
          title: "1. Define the company",
          blocks: [
            {
              steps: [
                "Set your password with [the link in your invitation email](sign-in) and sign in to the panel.",
                "Enter your [company details and logo](setup-company).",
                "Choose the [required documents](required-documents): what is needed for each trip, vehicle, trailer and driver?",
                "Review the [notification preferences](notifications).",
              ],
            },
            { tip: "Decide on the required documents before your first trip. Every new trip file takes the list as it is at that moment; open files do not change afterwards." },
          ],
        },
        {
          id: "ekip",
          title: "2. Add the team and the fleet",
          blocks: [
            {
              steps: [
                "[Invite the office team and assign their roles](setup-users).",
                "Add your [employees and drivers](setup-employees).",
                "Add your [vehicles and trailers](setup-vehicles) and assign their drivers.",
                "Enter the [expiry dates of the documents](upload-documents).",
                "Set the [service interval](maintenance) once; upcoming services are calculated automatically.",
              ],
            },
            { tip: "You do not have to type any of this one by one. [Upload your Excel lists as they are](setup-data-import); a list of 500 vehicles is imported in a few seconds." },
            { p: "Import the drivers first and then the vehicles: if your vehicle list contains driver names or trailer plates, they are matched automatically too." },
          ],
        },
        {
          id: "musteri",
          title: "3. Enter customers and balances",
          blocks: [
            {
              steps: [
                "Create your [customer cards](setup-customers) or import them in bulk.",
                "If you have agreed prices, add them as [rates](tariffs); the price is filled in automatically when you open a trip.",
                "Enter open balances from before Seferhane in [account balances](customer-accounts).",
              ],
            },
          ],
        },
        {
          id: "ilk-sefer",
          title: "4. Try your first trip from end to end",
          blocks: [
            {
              steps: [
                "[Create a new trip](first-trip) and read the vehicle’s suitability result.",
                "[Send the plan to the driver](driver-dispatch).",
                "[Move the trip forward step by step](trip-file): loading, departure, arrival, delivery.",
                "Enter the [expenses](trip-costs) and [upload the documents](trip-documents); with the last document [the file closes](trip-closing).",
                "Prepare the [invoice file](invoices).",
              ],
            },
            { info: "Once you have completed this sequence, you have done everything daily work involves. After that you only need to share the roles with your team." },
          ],
        },
        {
          id: "kontrol",
          title: "Is setup complete? Checklist",
          blocks: [
            {
              table: {
                head: ["Check", "Where to look"],
                rows: [
                  ["Our logo appears on the quote page", "Ayarlar & kullanıcılar › Şirket bilgileri (Settings & users › Company details)"],
                  ["No documents are missing", "Belge & uyum › Eksik belgeler (Documents & compliance › Missing documents)"],
                  ["Every load vehicle has a driver and every tractor unit has a trailer", "Filo & bakım › Araçlar (Fleet & maintenance › Vehicles)"],
                  ["Service intervals have been set", "Filo & bakım › Araç maliyetleri › Sıradaki bakımlar (Fleet & maintenance › Vehicle costs › Upcoming services)"],
                  ["The office team has accepted the invitations", "Ayarlar & kullanıcılar › Kullanıcılar & roller (Settings & users › Users & roles)"],
                  ["Customers have a contact email address", "Müşteri & teklif › Müşteriler (Customers & quotes › Customers)"],
                ],
              },
            },
          ],
        },
      ],
      related: ["setup-company", "setup-data-import", "first-trip"],
      keywords: "onboarding setup order start checklist kurulum",
    },
    {
      slug: "sign-in",
      title: "Invitation, sign-in and password",
      description: "Creating an account from an invitation, signing in, resetting your password and switching workspaces.",
      purpose: "Every user signs in with their own email address and password. With a single account you can belong to the workspaces of more than one company.",
      when: ["When you receive an invitation email", "When you sign in for the first time or again", "When you forget your password or want to change it"],
      who: "Everyone who uses the panel or the customer portal",
      place: "panel.seferhane.com",
      sections: [
        {
          id: "daveti-kabul",
          title: "Accept the invitation",
          blocks: [
            { p: "You join Seferhane by invitation. When your administrator adds you, you receive a link by email." },
            { steps: ["Open the link in the email.", "Check your name and choose a password (**Şifre**) of at least 8 characters.", "Click **Hesabı oluştur ve katıl** (Create account and join); the panel opens."] },
            { shot: "invite", alt: "Screen for joining the Academy workspace: full name, password and the Hesabı oluştur ve katıl (Create account and join) button" },
            { info: "The invitation link is valid for 7 days. If it has expired, ask your administrator to click **Yenile** (Renew) in the user list." },
            { p: "**If you already have a Seferhane account**, no email is sent. The invitation appears in your notifications in the panel and on the workspace selection screen; choose **Kabul et** (Accept) or **Reddet** (Decline) there." },
          ],
        },
        {
          id: "giris",
          title: "Sign in to the panel",
          blocks: [
            { steps: ["Open **panel.seferhane.com** in your browser.", "Fill in **E-posta** (Email) and **Şifre** (Password) and click **Giriş yap** (Sign in).", "If you have a single workspace it opens directly; if you have several, choose one from the list."] },
            { shot: "login", alt: "Seferhane sign-in screen: email, password, the Giriş yap (Sign in) button and the Şifremi unuttum (Forgot my password) link" },
            { p: "You can also use your company’s own address (for example **yourcompany.seferhane.com**); if you are signed out it takes you to the same sign-in screen." },
          ],
        },
        {
          id: "sifre",
          title: "Reset or change your password",
          blocks: [
            { list: ["**If you forgot it:** click **Şifremi unuttum** (Forgot my password) on the sign-in screen and set a new password from the link you receive by email.", "**If you want to change it:** choose **Şifre değiştir** (Change password) from the user menu in the top right corner."] },
            { shot: "user-menu", alt: "User menu: account and settings, customer portal, change password, about the app, sign out" },
            { tip: "If you work on a shared computer, choose **Çıkış yap** (Sign out) when you finish; this ends your session in all workspaces." },
          ],
        },
      ],
      related: ["navigation", "setup-users"],
      keywords: "login log in password forgot invitation create account workspace şifre giriş davet",
    },
    {
      slug: "navigation",
      title: "Get to know the panel",
      description: "The left menu, quick search, notifications, help and using the panel on a phone.",
      purpose: "You only need to learn the fixed parts of the panel once: the menu, search and notifications are in the same place on every page.",
      when: ["When you sign in for the first time", "When you want to find a trip, plate or customer quickly", "When you want to see what is waiting for you"],
      who: "Everyone who uses the panel",
      place: "On every page; the left menu and the top bar",
      sections: [
        {
          id: "ekranin-bolumleri",
          title: "Parts of the screen",
          blocks: [
            { shot: "panel-tour", alt: "Main screen of the panel with numbered markers on the menu, search, main action button, notifications, user menu and guide link" },
            {
              legend: [
                "**Workspace:** Shows which company you are in. If you have more than one, switch here.",
                "**Quick access:** Searches records and pages. The shortcut is **⌘K** (**Ctrl+K** on Windows).",
                "**Menu:** The modules. The numbers next to them show the records that need your attention.",
                "**Main action button:** At the top right of every page is the job done most often there: **Yeni sefer** (New trip), **Araç ekle** (Add vehicle), **Belge yükle** (Upload document) and so on.",
                "**Notifications:** Approvals, alerts, announcements and invitations sent to you.",
                "**User menu:** Settings, password change and sign-out.",
                "**Rehber (Guide):** Opens the guide that explains how to use that page.",
              ],
            },
          ],
        },
        {
          id: "yardim",
          title: "Open the guide when you get stuck",
          blocks: [
            { p: "Every page has a **Rehber** (Guide) link in its header; the guide for the page you are on opens in a new tab. **Yardım merkezi** (Help centre) at the bottom of the left menu brings the same guide, all other guides and the support details together in one window." },
            { shot: "help", alt: "Help centre window: the guide for this page, all guides and support contact details" },
          ],
        },
        {
          id: "hizli-arama",
          title: "Find a record in seconds",
          blocks: [
            { p: "Type a trip number, plate, customer, employee or document name. Click a result and the record opens directly." },
            { shot: "search", alt: "Quick access window with a search for AKD 101: trip, vehicle and driver results" },
          ],
        },
        {
          id: "bildirimler",
          title: "Read your notifications",
          blocks: [
            { p: "A dot on the bell icon means you have unread notifications. Click a notification to open the related record; to clear them all at once use **Tümünü okundu işaretle** (Mark all as read)." },
            { shot: "notifications", alt: "Notifications window: vehicles due for service, payments due and overdue" },
            { p: "Your company decides which topics send notifications. See [Notification preferences](notifications)." },
          ],
        },
        {
          id: "telefonda",
          title: "Use it on your phone",
          blocks: [
            { p: "The panel also works in your phone’s browser; there is no app to download. The three lines in the top left corner open the menu, and tables scroll sideways. It is enough for updating a status or uploading a photo of a document while you are out." },
            { phones: [{ shot: "mobile-dashboard", alt: "Overview screen on a phone" }, { shot: "mobile-trip", alt: "Trip file on a phone: the Varış yaptı (Arrived) button and the journey of the trip" }] },
          ],
        },
      ],
      related: ["lists", "dashboard", "glossary"],
      keywords: "menu search shortcut mobile phone notification bell help centre guide rehber",
    },
    {
      slug: "lists",
      title: "Working with lists",
      description: "Search, filters, tabs, sorting and export: the same in every module.",
      purpose: "All lists in Seferhane follow the same layout. Once you learn one of them, you know them all.",
      when: ["When you look for something among many records", "When you filter the records of a particular customer, vehicle or status", "When you want to open a list in Excel"],
      who: "Everyone who uses the panel",
      place: "Every page with a list",
      sections: [
        {
          id: "liste-duzeni",
          title: "Parts of a list",
          blocks: [
            { shot: "list-anatomy", alt: "Customer list with numbered markers on the tabs, search, filter, import, export and a row" },
            {
              legend: [
                "**Tabs** open the sub-lists of the same module.",
                "**Search** narrows the list as you type.",
                "**Filtrele** (Filter) opens the detailed filter panel.",
                "**İçe aktar** (Import) adds records in bulk from Excel (in the customer, vehicle, employee and document lists).",
                "**Dışa aktar** (Export) downloads the list you see.",
                "**Click a row:** the details of the record open.",
              ],
            },
            { p: "Click a column header with an arrow next to it to sort the list by that column." },
          ],
        },
        {
          id: "filtreleme",
          title: "Filter the list",
          blocks: [
            { steps: ["Click **Filtrele** (Filter).", "Open a property and tick the values you want.", "Click **Uygula** (Apply). Your choices appear as tags above the list; remove one with the cross on its tag."] },
            { shot: "filter-panel", alt: "Filter panel: trip statuses, customer, operation type and vehicle type" },
            { info: "If you choose several values within one property, records matching any of them are listed. If you choose values in different properties, only records matching all of them are listed." },
          ],
        },
        {
          id: "toplu",
          title: "Do the same thing for many records",
          blocks: [
            { p: "In lists with a checkbox at the start of each row, you can act on all the ticked records at once; the buttons appear above the list." },
            { list: ["**Trip files:** change the status, export the selected ones.", "**Vehicles:** set a service interval.", "**Rates:** apply a price increase.", "**Trips to invoice:** combine them in one invoice file."] },
            { p: "The checkbox in the header ticks every row on the page. If the list has several pages, an option to select all of them appears as well. If a record cannot be processed, you are told which one and why." },
          ],
        },
        {
          id: "disa-aktarma",
          title: "Export to Excel",
          blocks: [
            { p: "**Dışa aktar** (Export) downloads the list as a CSV file that opens in Excel. The search, tab, filter and sorting on screen apply to the file, and it contains **all pages**." },
            { tip: "To download just a few trips, tick their rows in the trip file list and use **Seçilenleri dışa aktar** (Export selected)." },
          ],
        },
      ],
      related: ["navigation", "data-export", "setup-data-import"],
      keywords: "filter search sort csv excel export list table bulk action select",
    },
    {
      slug: "glossary",
      title: "Glossary and statuses",
      description: "What the terms and the coloured status labels in the panel mean.",
      purpose: "See in one place what a term or a status label means.",
      when: ["When you wonder what an abbreviation stands for", "When you want to understand why a record appears red or yellow"],
      who: "Everyone who uses the panel",
      place: "The whole panel",
      sections: [
        {
          id: "terimler",
          title: "Terms",
          blocks: [
            {
              table: {
                head: ["Term", "Meaning"],
                rows: [
                  ["Çalışma alanı (Workspace)", "Your company’s private area in Seferhane. Your data never mixes with that of other companies."],
                  ["Operasyon dosyası (Trip file)", "The file that holds everything about one trip. Also called “sefer dosyası”."],
                  ["Yük talebi (Load request)", "A load the customer has asked for that has not been assigned to a vehicle yet."],
                  ["POD", "Proof of delivery: the document signed by the recipient, or a photo of it."],
                  ["CMR", "The international road consignment note."],
                  ["Navlun (Freight)", "The transport charge; it is the income of the trip."],
                  ["Dorse (Trailer)", "The part pulled by the tractor unit that carries the load. It has its own plate, inspection and maintenance."],
                  ["Parsiyel yük (Partial load)", "A load that does not fill the vehicle; it travels together with the loads of other customers."],
                  ["Avans hesabı (Advance account)", "One account that brings together the money given to an employee, what they spent on the road and what they returned."],
                  ["Tevkifat (VAT withholding)", "The part of VAT that the customer pays directly to the tax office."],
                  ["Cari hesap (Account balance)", "The total of what you and another company owe each other."],
                  ["SLA", "The time allowed for a first response to complaints and claims."],
                  ["DÖF (CAPA)", "Corrective and preventive action: what is done so that a non-conformity does not happen again."],
                  ["SRC, Psikoteknik", "The professional competence certificate and the psychometric report required for commercial drivers in Türkiye."],
                  ["ERP", "The accounting software you issue invoices from."],
                ],
              },
            },
          ],
        },
        {
          id: "sefer-durumlari",
          title: "Trip statuses",
          blocks: [
            {
              table: {
                head: ["Status", "What does it tell you?"],
                rows: [
                  ["Planlandı (Planned)", "Vehicle and driver are set; the trip has not been sent to the driver yet."],
                  ["Şoföre iletildi (Sent to driver)", "The driver has been informed; loading is awaited."],
                  ["Yüklemede (Loading)", "The vehicle is at the loading point."],
                  ["Yolda (On the road)", "The vehicle is on its way to the delivery point."],
                  ["Varış yaptı (Arrived)", "The vehicle is at the delivery point; delivery is awaited."],
                  ["Teslim edildi (Delivered)", "The load has been delivered; the file is not closed yet."],
                  ["Evrak bekliyor (Awaiting documents)", "Delivered, but required documents are missing."],
                  ["Tamamlandı (Completed)", "Documents are complete and the file is closed; ready to invoice."],
                  ["İptal edildi (Cancelled)", "The trip will not take place; the file stays in the records."],
                ],
              },
            },
            { p: "If you also see **Gecikti** (Late) next to the status, the planned delivery time has passed; **Fiyat bekliyor** (Awaiting price) means the freight has not been entered yet." },
          ],
        },
        {
          id: "renkler",
          title: "Colours",
          blocks: [
            { list: ["**Green:** complete, valid or active.", "**Blue:** planned or in progress.", "**Yellow:** approaching or waiting; worth a look.", "**Red:** late, expired or missing; action is needed."] },
          ],
        },
      ],
      related: ["what-is-seferhane", "trip-file", "document-compliance"],
      keywords: "terms abbreviations pod cmr sla capa freight withholding status colour label trailer partial advance account awaiting price navlun dorse tevkifat döf cari",
    },
  ],
};
