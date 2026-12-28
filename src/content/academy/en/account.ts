import type { GuideCategory } from "../types";

export const account: GuideCategory = {
  id: "account",
  title: "Account & support",
  description: "Plan, activity log, downloading your data and frequently asked questions.",
  guides: [
    {
      slug: "subscription",
      title: "Plan, usage and payment",
      description: "See your plan, your remaining allowance and your subscription invoices.",
      purpose: "Shows which modules are open, how many vehicles and users you can still add, and your payment status.",
      when: ["Before you add a new vehicle or user", "When you look for your subscription invoice", "When a module appears locked"],
      who: "Company administrator",
      place: "Ayarlar & kullanıcılar › Paket & kullanım (Settings & users › Plan & usage)",
      sections: [
        {
          id: "kullanim",
          title: "See your usage",
          blocks: [
            { shot: "usage", alt: "Usage card: storage, office users, vehicles, driver records and portal users" },
            { p: "When you reach a limit, no new vehicle or user can be added and the panel tells you why. You can make room by [removing a vehicle you no longer use from the fleet](offboarding) or by deactivating a user. Drivers and portal users are unlimited, and trailers do not count as vehicles." },
          ],
        },
        {
          id: "paketler",
          title: "What does each plan include?",
          blocks: [
            {
              table: {
                head: ["", "Starter", "Professional", "Enterprise"],
                rows: [
                  ["Vehicles", "10", "50", "Unlimited"],
                  ["Office users", "2", "10", "Unlimited"],
                  ["Storage", "20 GB", "200 GB", "1 TB"],
                  ["Trips, documents, fleet, employees, balances, tasks, reports", "Yes", "Yes", "Yes"],
                  ["Quotes, rates, profitability, invoicing & collections", "Add-on", "Yes", "Yes"],
                  ["Quality, quotas, leave, advances, performance", "Add-on", "Yes", "Yes"],
                  ["Customer portal, announcements", "—", "Add-on", "Yes"],
                  ["Automation", "—", "Add-on", "Yes"],
                ],
              },
            },
            { p: "To change your plan, write to **info@seferhane.com**. Your data stays as it is." },
          ],
        },
        {
          id: "odeme",
          title: "Payment and late payment",
          blocks: [
            { p: "You are notified when your subscription invoice is issued; the invoice and the bank details are on this tab. Payment is made by bank transfer." },
            { steps: ["If the payment is late, a notice appears at the top of the panel; everything keeps working.", "When the extra time runs out, the panel becomes **read-only**: you can see your records but cannot add new ones.", "If payment is still not made, the panel is locked and only the subscription details are shown.", "Once the payment is recorded, the panel opens where you left off."] },
            { info: "Your data is not deleted at any stage. The last day of the extra time is shown as a date on this tab." },
          ],
        },
      ],
      related: ["data-export", "setup-users", "faq"],
      keywords: "plan subscription payment invoice limit quota upgrade read-only locked paket abonelik",
    },
    {
      slug: "activity-log",
      title: "Activity log",
      description: "Who changed what, and when?",
      purpose: "Keeps every change in the panel together with the person and the time. It helps you find the source of a disagreement or a mistake.",
      when: ["When you want to know who changed a record", "When you notice an unexpected change", "When you present records for an audit"],
      who: "Manager and Company administrator",
      place: "Ayarlar & kullanıcılar › Aktivite kayıtları (Settings & users › Activity log)",
      sections: [
        {
          id: "arayin",
          title: "Find the change",
          blocks: [
            { steps: ["Type a user name, trip number, plate or action in the search field.", "If needed, narrow the list by person or date with **Filtrele** (Filter).", "To download the records, click **… kaydı dışa aktar** (Export … records) in the corner of the card; all the records you filtered are downloaded, and the button shows how many there are."] },
            { shot: "activity-log", alt: "Activity log: time, user, record and action" },
            { tip: "You do not need to come here for the history of a single record: trip, vehicle, customer and invoice windows each have their own **İşlem geçmişi** (History) at the bottom." },
          ],
        },
      ],
      related: ["setup-users", "data-export"],
      keywords: "log audit trail history who changed aktivite",
    },
    {
      slug: "data-export",
      title: "Downloading your data",
      description: "Get all of your records as files that open in Excel.",
      purpose: "Your data belongs to you; you can download all of it whenever you like.",
      when: ["When you want a backup", "When your accountant or consultant asks for data", "When you do your own analysis in Excel"],
      who: "Company administrator and Manager",
      place: "Ayarlar & kullanıcılar › Şirket bilgileri › Verileriniz size ait (Settings & users › Company details › Your data belongs to you)",
      sections: [
        {
          id: "tamami",
          title: "Download all records of one type",
          blocks: [
            { steps: ["On the **Şirket bilgileri** (Company details) tab, find the **Verileriniz size ait** (Your data belongs to you) card.", "Click the type you want: customers, vehicles, employees, trips, documents, vehicle costs, account balances, claims & complaints, invoice files or collections.", "Open the downloaded CSV file in Excel."] },
            { shot: "settings-export", alt: "Card with download buttons for customers, vehicles, trips and other records" },
          ],
        },
        {
          id: "bir-kismi",
          title: "Download only a part",
          blocks: [
            { p: "For a narrower list, such as the trips of one customer, filter the list on its own page and click **Dışa aktar** (Export). See [Working with lists](lists#disa-aktarma)." },
          ],
        },
      ],
      related: ["lists", "setup-data-import", "activity-log"],
      keywords: "backup export csv excel gdpr download",
    },
    {
      slug: "faq",
      title: "Frequently asked questions",
      description: "Where people get stuck most often, with short solutions.",
      purpose: "Helps you quickly find the reason, and what to do, when something does not go as expected.",
      when: ["When you cannot see a button", "When an action is blocked", "Before you write to the support team"],
      who: "Everyone who uses the panel",
      place: "The whole panel",
      sections: [
        {
          id: "sefer",
          title: "Trips and planning",
          blocks: [
            {
              table: {
                head: ["Question", "Answer"],
                rows: [
                  ["Why can’t I assign a trip to this vehicle?", "The reason is shown next to the plate in the vehicle list and in the red box in the window: an expired document, maintenance, leave or a conflict. See [Suitability check](vehicle-check)."],
                  ["Why can’t I open a second trip on the same day?", "Enter the loading and delivery times of both trips; if the times do not overlap, the assignment is made. If the loads travel together in the same vehicle, choose [Partial load](loads#parsiyel)."],
                  ["Why is there no “Dosyayı kapat” (Close file) button?", "A required document is missing, or you do not have approval permission. See [Closing a trip](trip-closing)."],
                  ["Why did the file close by itself?", "When the last required document is uploaded or marked **Gerekmiyor** (Not needed), the file of a delivered trip closes. See [Closing a trip](trip-closing)."],
                  ["I clicked the wrong step. How do I undo it?", "In the trip file, click the right step under **Seferin yolculuğu** (Journey of the trip)."],
                  ["Can I add an expense to a closed file?", "Yes, you can add expenses and advances without reopening the file."],
                ],
              },
            },
          ],
        },
        {
          id: "belge",
          title: "Documents",
          blocks: [
            {
              table: {
                head: ["Question", "Answer"],
                rows: [
                  ["I uploaded the inspection but the vehicle is still blocked. Why?", "The new document is awaiting approval. The block is lifted when someone with permission [approves it](document-compliance#onaylayin)."],
                  ["I uploaded the document but it still appears as missing.", "Its name does not match the name in the required list. Use the **Yükle** (Upload) button on the **Eksik belgeler** (Missing documents) tab."],
                  ["This trip does not need a delivery note. What should I do?", "In the trip file, click **Gerekmiyor** (Not needed) next to the document."],
                ],
              },
            },
          ],
        },
        {
          id: "para",
          title: "Invoices and money",
          blocks: [
            {
              table: {
                head: ["Question", "Answer"],
                rows: [
                  ["Does Seferhane issue invoices?", "No, it prepares them. You issue them in your accounting software. See [Invoice file](invoices)."],
                  ["Why is the trip not in the list of trips to invoice?", "Its file has not been closed yet."],
                  ["Why can’t I add the trip to an invoice?", "Its freight has not been entered; the list shows **Fiyat bekliyor** (Awaiting price). Click the row and [enter the freight](invoices#fiyat-bekliyor)."],
                  ["I entered the wrong payment.", "Open the record, click **Geri al** (Reverse) and enter the right one."],
                  ["Why does the profit say “Gider girilmedi” (No expenses entered)?", "The trip has no expenses at all. [Add an expense](trip-costs) and the profit is calculated."],
                ],
              },
            },
          ],
        },
        {
          id: "yetki",
          title: "Users and access",
          blocks: [
            {
              table: {
                head: ["Question", "Answer"],
                rows: [
                  ["I can’t see a module in the menu.", "Your role has no access to it, or it is not in your plan. Ask your company administrator."],
                  ["The invitation email did not arrive.", "Check your spam folder. If you already have an account no email is sent; the invitation is in your notifications in the panel."],
                  ["The invitation link does not work.", "Its 7 days have passed. Ask your administrator to click **Yenile** (Renew) in the user list."],
                  ["Should I create accounts for my drivers?", "No. Drivers do not sign in to the panel; they receive the plan on WhatsApp and send the documents back the same way."],
                ],
              },
            },
          ],
        },
        {
          id: "destek",
          title: "If you could not find the answer",
          blocks: [
            { p: "Open **Yardım merkezi** (Help centre) at the bottom of the left menu, or write to **info@seferhane.com**. We can help faster if you tell us which page and which record you were on and what the screen says." },
          ],
        },
      ],
      related: ["what-is-seferhane", "step-by-step-setup", "glossary"],
      keywords: "faq help support problem error why",
    },
  ],
};
