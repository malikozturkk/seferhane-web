import type { GuideCategory } from "../types";

export const management: GuideCategory = {
  id: "management",
  title: "Management",
  description: "Tasks, claims, announcements, reports and automation.",
  guides: [
    {
      slug: "tasks",
      title: "Tasks",
      description: "Give a job an owner and a date; overdue work makes itself visible.",
      purpose: "Keeps work from getting lost in chat messages. Every job has a responsible person, a due date and a result.",
      when: ["When you ask someone to do something", "When you wonder how far a job has got", "When you follow the paperwork and document tasks created automatically"],
      who: "Operations, Planning, Fleet, Quality, HR, Manager and Company administrator",
      place: "Yönetim › Görev & iş akışı (Management › Tasks & workflow)",
      sections: [
        {
          id: "olusturun",
          title: "Create a task",
          blocks: [
            { steps: ["Click **Görev oluştur** (Create task).", "Write the **Görev başlığı** (Task title) as something to do (for example “Winter tyre check for 34 AKD 103”).", "Choose the **Sorumlu** (Responsible person) and the **Son tarih** (Due date).", "Enter a trip number or plate under **İlişkili kayıt** (Related record); with a trip number you can go from the task to the trip.", "If there are several steps, write them in the **Kontrol listesi** (Checklist), one item per line.", "Click **Görevi oluştur** (Create the task). The responsible person is notified."] },
            { shot: "task-add", alt: "Create task window: title, responsible person, due date, priority, related record and checklist" },
          ],
        },
        {
          id: "takip",
          title: "Follow and complete tasks",
          blocks: [
            { shot: "tasks", alt: "Task list: number of open tasks, tasks due today and overdue; task, responsible person, priority, due date and status" },
            { p: "Your own work is on the **Bana atananlar** (Assigned to me) tab. Open the task, tick the checklist and click **Tamamlandı** (Completed) when you are done." },
            { shot: "task-detail", alt: "Task details: responsible person, related trip, checklist and the completed button" },
            { info: "If you are not allowed to approve tasks, the button says **Onaya gönder** (Send for approval). The task is completed when your manager approves it on the **Onay bekleyenler** (Awaiting approval) tab." },
          ],
        },
        {
          id: "otomatik",
          title: "What is an “Otomatik görev” (Automatic task)?",
          blocks: [
            { p: "In situations such as an expiring document or a missing proof of delivery, the panel creates a task itself. When the work is done (the document is uploaded), the task is completed automatically; you do not have to close it. See [Automation](automation)." },
          ],
        },
      ],
      related: ["automation", "claims", "dashboard"],
      keywords: "task job to-do responsible checklist approval görev",
    },
    {
      slug: "claims",
      title: "Claims and complaints",
      description: "Open a file for damage, delays and customer complaints and follow it to the end.",
      purpose: "Records what the problem was, who dealt with it, how much it cost and how it ended.",
      when: ["When a load or vehicle is damaged", "When a customer complains", "When you collect documents for an insurance claim"],
      who: "Operations, Manager and Company administrator; Quality and Fleet can view",
      place: "Yönetim › Hasar & şikâyet (Management › Claims & complaints)",
      sections: [
        {
          id: "dosya-acin",
          title: "Open a file",
          blocks: [
            { steps: ["Click **Dosya aç** (Open file). You can also do this from the **Hasar kayıtları** (Claims) tab in the trip file.", "Enter the **Dosya başlığı** (File title) and **Tür** (Type): load damage, vehicle damage, customer complaint or delay.", "Enter the trip number under **İlişkili kayıt** (Related record) and choose the **Sorumlu** (Responsible person).", "If you know them, add the estimated amount and the insurance file number.", "Upload photos, reports and transport documents (10 files at most).", "Click **Dosyayı aç** (Open the file)."] },
            { shot: "claim-add", alt: "Open claim file window: title, type, related trip, responsible person, estimated amount and file area" },
            { tip: "Complaints your customers send from the portal are opened here as a file automatically." },
          ],
        },
        {
          id: "ilk-yanit",
          title: "Give the first response within 24 hours",
          blocks: [
            { shot: "claims", alt: "Open files: time left for the first response, status and amount" },
            { p: "The **İlk yanıt** (First response) column counts down. When you open the file and click **İncelemeye al** (Start review), the first response counts as given and the countdown stops." },
          ],
        },
        {
          id: "sonuclandirin",
          title: "Close the case",
          blocks: [
            { steps: ["Open the file and click **Sonuçlandır** (Close case).", "Choose how it ended: payment made, covered by insurance, resolved without payment, rejected or incorrect record.", "If there was a payment, enter the amount, followed by a short explanation."] },
            { shot: "claim-detail", alt: "Claim file under review: details, history and the close case button" },
          ],
        },
        {
          id: "analiz",
          title: "Spot recurring problems",
          blocks: [
            { p: "The **Hasar analizi** (Claims analysis) tab shows how the files are distributed by type. If the same type keeps recurring, open a [non-conformity record](quality) and take lasting action." },
            { shot: "claims-analysis", alt: "Distribution chart by type of claim" },
          ],
        },
      ],
      related: ["quality", "driver-performance", "customer-portal"],
      keywords: "claim damage complaint insurance report delay sla hasar şikâyet",
    },
    {
      slug: "announcements",
      title: "Announcements",
      description: "Tell the whole team at once.",
      purpose: "Publishes information that concerns everyone, such as meetings, holidays and rule changes, in the panel and sends it as a notification.",
      when: ["When there is news for the whole team", "When working hours or rules change"],
      who: "Operations, Manager and Company administrator",
      place: "Yönetim › Duyurular (Management › Announcements)",
      plan: "external",
      sections: [
        {
          id: "yayinlayin",
          title: "Publish an announcement",
          blocks: [
            { steps: ["Click **Duyuru yaz** (Write announcement).", "Keep the text short and clear; include the date and time if there is one.", "Click **Duyuruyu yayınla** (Publish announcement)."] },
            { shot: "announcement-add", alt: "Write announcement window: the text and the publish button" },
            { shot: "announcements", alt: "List of published announcements" },
            { warning: "A published announcement cannot be changed. Read the text once more before you publish it." },
            { info: "Drivers are not users, so they do not see announcements; let them know over WhatsApp." },
          ],
        },
      ],
      related: ["notifications", "tasks"],
      keywords: "announcement message news team meeting duyuru",
    },
    {
      slug: "reports",
      title: "Reports",
      description: "Open, download or print ready-made reports, or send them by email every week.",
      purpose: "Produces ready-made reports from the records entered in the panel. You do not have to add things up in Excel.",
      when: ["In weekly and monthly meetings", "When you present service performance to a customer", "When you send a manager regular information"],
      who: "Operations, Sales, Finance, Manager and Company administrator",
      place: "Yönetim › Raporlar & analitik (Management › Reports & analytics)",
      sections: [
        {
          id: "hazir-raporlar",
          title: "Which report shows what?",
          blocks: [
            { shot: "reports", alt: "Report library: six ready-made reports with open report buttons" },
            {
              table: {
                head: ["Report", "The question it answers"],
                rows: [
                  ["Operasyon performansı (Operations performance)", "How many trips did we make, how many were on time, is the paperwork complete?"],
                  ["Belge & uyum raporu (Documents & compliance report)", "Which documents are missing, and which expire in 30, 60 and 90 days?"],
                  ["Sefer kâr özeti (Trip profit summary)", "What are the income, expenses and profit of the trips?"],
                  ["Görev & ekip performansı (Task & team performance)", "How many tasks were completed, and how many were late?"],
                  ["Müşteri hizmet raporu (Customer service report)", "How well did we serve each customer?"],
                  ["Gelişmiş kârlılık analizi (Advanced profitability analysis)", "How much did each customer, lane, vehicle and driver earn?"],
                ],
              },
            },
          ],
        },
        {
          id: "acin",
          title: "Open and share a report",
          blocks: [
            { steps: ["Click **Raporu aç** (Open report) on the report’s card; it opens with the last 30 days.", "Change the **Tarih aralığı** (Date range), up to two years.", "Get the file with **Excel uyumlu indir** (Download for Excel) or click **Yazdır** (Print).", "If you will look at the same dates again, choose **Raporu kaydet** (Save report); it stays on the **Kayıtlı raporlar** (Saved reports) tab."] },
            { shot: "report-open", alt: "Trip profit summary report: date range, totals, chart and trip table" },
            { p: "In the **Gelişmiş kârlılık analizi** (Advanced profitability analysis), customer, lane, vehicle and driver are on separate tabs, each listed with its own total." },
            { shot: "report-profit", alt: "Advanced profitability analysis: customer, lane, vehicle and driver tabs; trips, income, expenses, profit and margin" },
          ],
        },
        {
          id: "belge-raporu",
          title: "The document report looks ahead",
          blocks: [
            { p: "The **Belge & uyum raporu** (Documents & compliance report) shows what is coming, not what has passed: it opens with the next 30 days, and you extend it with the **60 gün** (60 days) and **90 gün** (90 days) buttons. Expired documents, missing required documents and trips with missing paperwork are in the same list; use it to plan inspection and insurance appointments together." },
            { shot: "report-docs", alt: "Documents & compliance report: 30, 60 and 90 day selection, expired and expiring documents, missing documents" },
          ],
        },
        {
          id: "zamanlayin",
          title: "Send it by email every week",
          blocks: [
            { steps: ["Click the calendar icon on the report’s card.", "Tick the people who should receive the report.", "Click **Zamanla** (Schedule). The previous week’s report is sent every Monday at 08:00; the document report covers the next 30 days instead."] },
            { info: "Saving and scheduling reports is available to the Finance, Manager and Company administrator roles; Operations and Sales can view and download reports." },
            { shot: "report-schedule", alt: "Send by email every week window: list of recipients and the schedule button" },
          ],
        },
      ],
      related: ["trip-profitability", "driver-performance", "dashboard"],
      keywords: "report excel print analysis weekly email scheduled 30 60 90 days document expiry rapor",
    },
    {
      slug: "automation",
      title: "Automation",
      description: "Leave follow-up work to the panel with “when this happens, do that” rules.",
      purpose: "Does the follow-ups that are easy to forget: creates a task for an expiring document, reports a vehicle due for service and tells the manager about overdue work.",
      when: ["When you keep setting the same reminder by hand", "When you want to change the ready-made reminder times", "When you wonder why a task was created by itself"],
      who: "Manager and Company administrator",
      place: "Yönetim › Otomasyon (Management › Automation)",
      plan: "analytics",
      sections: [
        {
          id: "hazir-kurallar",
          title: "Ready-made rules",
          blocks: [
            { shot: "automation", alt: "Automation page: active rules, ready-made rule labels and last run time" },
            { p: "Seferhane comes with seven ready-made rules. They work **in every plan**; you need the Automation module to change them or add new ones." },
            { list: ["30 days before a document expires, the team is notified.", "15 days before, a task is created for the responsible person.", "7 days before, the manager is notified.", "When a trip is delivered and the POD is missing, a task is created.", "When a task is 24 hours overdue, the manager is notified.", "15 days before a vehicle’s service date, the team is notified.", "1,000 km before a vehicle’s service, the team is notified."] },
          ],
        },
        {
          id: "kural-ekleyin",
          title: "Add your own rule",
          blocks: [
            { steps: ["Click **Kural ekle** (Add rule).", "Under **Ne olunca?** (When what happens?), choose the situation (for example when a vehicle’s service date approaches).", "Enter how many days, hours or kilometres in advance it should run.", "Under **Ne yapılsın?** (What should be done?), choose to create a task or to notify the manager or the team.", "Read the sentence in the **Kuralınız** (Your rule) box; if it is what you want, click **Kuralı ekle** (Add the rule)."] },
            { shot: "automation-add", alt: "Add rule window: when what happens, how many days in advance, what should be done and the rule as a sentence" },
          ],
        },
        {
          id: "calisma",
          title: "When do the rules run?",
          blocks: [
            { p: "The rules run by themselves every night. If you do not want to wait, click **Şimdi çalıştır** (Run now). The **Çalıştırma geçmişi** (Run history) tab shows how many records each rule found." },
            { shot: "automation-history", alt: "Run history: rules, records found and tasks created" },
            { info: "To pause a rule, switch it off; there is no need to delete it. The same task is not created twice for the same record." },
          ],
        },
      ],
      related: ["tasks", "expiring-documents", "maintenance"],
      keywords: "rule automatic reminder create task notification trigger otomasyon kural",
    },
  ],
};
