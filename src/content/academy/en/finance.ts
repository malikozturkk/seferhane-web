import type { GuideCategory } from "../types";

export const finance: GuideCategory = {
  id: "finance",
  title: "Finance",
  description: "Invoice preparation, collections, account balances and profitability.",
  guides: [
    {
      slug: "invoices",
      title: "Preparing an invoice file",
      description: "Select closed trips and create a file ready for accounting, with VAT and due date.",
      purpose: "Makes clear which trips have been invoiced and which are waiting. Seferhane prepares the invoice; you issue the official one in your own accounting software.",
      when: ["When trip files are closed", "When you do your weekly or monthly invoicing", "When you combine several trips of a customer in one invoice"],
      who: "Finance, Manager and Company administrator",
      place: "Ticari › Fatura & tahsilat (Commercial › Invoicing & collections)",
      plan: "commercial",
      before: ["The file of the trip must be [closed](trip-closing)."],
      sections: [
        {
          id: "secin",
          title: "Select the trips",
          blocks: [
            { steps: ["Open the **Fatura & tahsilat › Faturalanacak seferler** (Invoicing & collections › Trips to invoice) tab.", "Tick the trips to invoice for one customer.", "Click **Fatura dosyası oluştur** (Create invoice file)."] },
            { shot: "invoice-select", alt: "Selected trips of the same customer in the list of trips to invoice" },
            { info: "An invoice file can only contain trips of the same customer. Create separate files for different customers." },
          ],
        },
        {
          id: "fiyat-bekliyor",
          title: "If a trip has no freight",
          blocks: [
            { p: "A trip that left without an agreed price appears in this list as **Fiyat bekliyor** (Awaiting price) and cannot be added to an invoice until its freight is entered. You do not have to go back to operations: click its row, enter the amount and choose **Navlunu kaydet** (Save freight). If you have a [rate](tariffs) with the customer for that lane, the amount is filled in automatically." },
            { shot: "invoice-price", alt: "Enter freight window: trip, customer, route and freight amount" },
          ],
        },
        {
          id: "olusturun",
          title: "Create the file",
          blocks: [
            { steps: ["Check the **Açıklama** (Description) that will appear on the invoice.", "Choose the **KDV oranı** (VAT rate) and, if needed, the **Tevkifat** (VAT withholding).", "Enter the **Fatura tarihi** (Invoice date) and **Vade** (Payment term): immediate, 30, 45 or 60 days.", "Check the amount under **Müşterinin ödeyeceği** (Payable by the customer) and click **Dosyayı oluştur** (Create file)."] },
            { shot: "invoice-new", alt: "Create invoice file window: description, VAT, withholding, invoice date, payment term and total" },
          ],
        },
        {
          id: "aktarildi",
          title: "Issue the invoice and mark it",
          blocks: [
            { steps: ["Issue the invoice in your accounting software.", "On the **Fatura dosyaları** (Invoice files) tab, open the file and click **ERP’ye aktarıldı** (Transferred to ERP).", "The receivable is added to both the **Tahsilat** (Collections) tab and the customer’s account.", "On the **Tahsilat** (Collections) tab, open the same record and enter the **Kesilen faturanın numarası** (Number of the issued invoice) to match it with the official invoice."] },
            { shot: "invoice-detail", alt: "Invoice file details: trips, amounts and the transferred to ERP button" },
            { shot: "invoice-files", alt: "List of invoice files and their statuses" },
          ],
        },
        {
          id: "duzeltme",
          title: "Correct a file prepared by mistake",
          blocks: [
            {
              table: {
                head: ["Status", "What to do"],
                rows: [
                  ["Ready to transfer", "Change it with **Düzenle** (Edit) or choose **Dosyayı iptal et** (Cancel file); the trips return to the list of trips to invoice"],
                  ["Transferred to ERP, no payment received", "First choose **Aktarımı geri al** (Undo transfer), then edit or cancel it"],
                  ["Payment entered", "First [reverse the payment](collections), then follow the steps above"],
                ],
              },
            },
          ],
        },
      ],
      related: ["trip-closing", "collections", "customer-accounts"],
      keywords: "invoice vat withholding due date erp accounting awaiting price enter freight fatura",
    },
    {
      slug: "collections",
      title: "Tracking collections",
      description: "See which customer owes how much and which payment is late, and record incoming money.",
      purpose: "Tracks whether issued invoices have been paid. It also records partial payments and shows the remaining amount.",
      when: ["When a payment arrives in your bank account", "When you call customers who are late", "When you make your weekly cash plan"],
      who: "Finance, Manager and Company administrator",
      place: "Fatura & tahsilat › Tahsilat (Invoicing & collections › Collections)",
      plan: "commercial",
      sections: [
        {
          id: "liste",
          title: "See the receivables",
          blocks: [
            { shot: "collections", alt: "Collections list: customer, invoice file, due date, delay, amount and remaining" },
            { p: "Overdue invoices are shown with the number of days they are late. Click a row to see the trips in the invoice and the payments made so far." },
          ],
        },
        {
          id: "girin",
          title: "Enter a payment",
          blocks: [
            { steps: ["Click the row of the invoice.", "Choose **Tahsilat gir** (Enter payment).", "**Tutar** (Amount) is filled in with the remaining debt. If you did not receive all of it, enter the part you received; the rest stays open.", "Enter the **Tahsilat tarihi** (Payment date) and, if you like, a note (bank transfer, cheque number).", "Click **Tahsilatı kaydet** (Save payment)."] },
            { shot: "collection-add", alt: "Enter payment window: amount, date and note" },
            { shot: "collection-detail", alt: "Invoice details: partial payment and remaining amount" },
            { info: "The payment is also posted to the customer’s [account](customer-accounts). Do not enter it in both places." },
          ],
        },
        {
          id: "geri-alin",
          title: "Reverse a wrong payment",
          blocks: [
            { p: "In the invoice details, click **Geri al** (Reverse) next to the payment, then enter the right one. A reversed record is not deleted; you can see who reversed it and when." },
          ],
        },
      ],
      related: ["invoices", "customer-accounts", "account-statement"],
      keywords: "payment receivable late due date partial payment bank tahsilat",
    },
    {
      slug: "customer-accounts",
      title: "Account balances",
      description: "See who owes whom and how much; add payables and receivables.",
      purpose: "Brings everything you owe and are owed by customers, suppliers and workshops together in one place.",
      when: ["When you owe a company money or it owes you", "When you enter open balances from before Seferhane", "When you plan upcoming payments"],
      who: "Finance, Manager and Company administrator",
      place: "Ticari › Cari hesaplar (Commercial › Account balances)",
      sections: [
        {
          id: "okuyun",
          title: "Read the accounts",
          blocks: [
            { shot: "ledger", alt: "Account balances: total receivable and payable, and each company’s receivable, payable, overdue amount and balance" },
            { list: ["**Firmalar** (Companies): the overall position of each company.", "**Tüm kayıtlar** (All records): individual payables and receivables.", "**Alacaklarımız** (Our receivables) and **Borçlarımız** (Our payables): lists by direction.", "**Vadesi gelenler** (Due): what has to be paid today or was due earlier.", "**Kapananlar** (Closed): records that have been paid in full."] },
            { shot: "ledger-entries", alt: "List of all records: company, amount, due date and status" },
          ],
        },
        {
          id: "ekleyin",
          title: "Add a payable or receivable",
          blocks: [
            { steps: ["Click **Borç / alacak ekle** (Add payable / receivable).", "Choose the company; if it is not in the list, enter its name with **Listede yok, yeni firma yaz** (Not in the list, enter a new company).", "Answer the question **Kimin kime borcu var?** (Who owes whom?).", "Enter **Tutar** (Amount), **Kayıt tarihi** (Record date) and **Vade** (Due date).", "Click **Kaydı ekle** (Add record)."] },
            { shot: "ledger-add", alt: "Add payable / receivable window: company, direction, amount, date and due date" },
            { warning: "Do not add a receivable here that comes from an invoice file; it is posted to the account automatically when you transfer the invoice." },
          ],
        },
        {
          id: "vade",
          title: "Let the panel watch the due dates",
          blocks: [
            { p: "You are notified about records that fall due that day and about those that become overdue; amounts to collect and amounts to pay are reported separately. Click the notification to open the **Vadesi gelenler** (Due) tab. If you do not want this, switch off **Alacak & borç vadesi** (Receivable & payable due dates) in the [notification preferences](notifications)." },
          ],
        },
        {
          id: "odeme",
          title: "Record a payment",
          blocks: [
            { p: "Open the record and enter the incoming or outgoing payment. If part of it was paid, the status becomes **Kısmi ödendi** (Partly paid); if all of it was paid, **Kapandı** (Closed). If a payment was entered incorrectly, reverse it and enter it again. To cancel a record that has payments, reverse the payments first." },
          ],
        },
      ],
      related: ["account-statement", "collections", "customer-card"],
      keywords: "balance payable receivable supplier due date payment reminder overdue cari",
    },
    {
      slug: "account-statement",
      title: "Account statement",
      description: "Get the movements with a company as a PDF with your letterhead or as an Excel file, and share it.",
      purpose: "Lets you reconcile with a company: what was charged on which date, what was paid and what remains today.",
      when: ["When you reconcile with a customer at the end of the month", "When a company asks for a statement", "When there is a disagreement about the balance"],
      who: "Finance, Manager and Company administrator",
      place: "Cari hesaplar › Firmalar › company row (Account balances › Companies)",
      sections: [
        {
          id: "alin",
          title: "Get the statement",
          blocks: [
            { steps: ["On the **Cari hesaplar › Firmalar** (Account balances › Companies) tab, click the company. **Hesap ekstresi** (Account statement) on the customer card opens the same place.", "Choose the date range.", "Check the movements and the remaining balance."] },
            { shot: "ledger-statement", alt: "Account statement window: balance, date range, movements and the Excel download and PDF / print buttons" },
          ],
        },
        {
          id: "gonderin",
          title: "Send it to the company",
          blocks: [
            { steps: ["Click **PDF / yazdır** (PDF / print); the statement page with your logo opens.", "Click **Yazdır / PDF kaydet** (Print / save PDF). In the print window, choose **Save as PDF** or your printer as the destination.", "Send the saved PDF by email or WhatsApp; the file name contains the company and the date."] },
            { shot: "statement-page", alt: "Account statement with letterhead: company logo and tax details, customer, balance and movements" },
            { list: ["The logo, address and tax details in the letterhead come from [Company details](setup-company).", "The statement is written from the company’s point of view: next to the balance, **B** (Borç) means the company owes money and **A** (Alacak) means it is owed money.", "If you chose a date range, **Önceki dönemden devreden** (Carried over from the previous period) in the first row is the balance before that date."] },
            { tip: "If you want to compare the movements with your own list, use **Excel uyumlu indir** (Download for Excel)." },
          ],
        },
      ],
      related: ["customer-accounts", "collections"],
      keywords: "statement reconciliation balance pdf print letterhead excel ekstre",
    },
    {
      slug: "trip-profitability",
      title: "Cost and profitability",
      description: "Which trip, which customer and which lane makes you money?",
      purpose: "Lets you look at profit rather than turnover. It compares income and expenses by trip, customer and lane.",
      when: ["In your month-end review", "Before you give a customer a new price", "When you want to find a lane that loses money"],
      who: "Finance, Manager and Company administrator; Sales can view",
      place: "Ticari › Maliyet & kârlılık (Commercial › Cost & profitability)",
      plan: "commercial",
      before: ["The [trip expenses](trip-costs) must be entered; profit is calculated from them."],
      sections: [
        {
          id: "genel",
          title: "Overview",
          blocks: [
            { shot: "costs", alt: "Cost and profitability overview: income, expenses, gross profit and breakdown of expenses" },
            { p: "Choose the period in the top right corner; the boxes and charts are calculated for those dates. In the tabs below, **Gerçekleşen** (Actual) shows delivered trips and **Planlanan** (Planned) shows trips not delivered yet." },
          ],
        },
        {
          id: "kirilim",
          title: "Look by trip, customer and lane",
          blocks: [
            { shot: "costs-trips", alt: "Trip profitability list: freight, expenses, profit and margin" },
            { shot: "costs-customers", alt: "Profitability by customer: number of trips, income, expenses and margin" },
            { shot: "costs-lanes", alt: "Profitability by lane: income, expenses and margin by route" },
            { p: "If you see a lane with a low margin, click the row to go to its trips; the trip file shows whether the difference comes from fuel, bridges or a low freight price." },
          ],
        },
        {
          id: "gider-girilmedi",
          title: "What does “Gider girilmedi” (No expenses entered) mean?",
          blocks: [
            { p: "If a trip has no expenses at all, the panel does not count the whole freight as profit; it marks the trip **Gider girilmedi** (No expenses entered). Once you enter an expense, the trip is included in the calculation." },
          ],
        },
      ],
      related: ["trip-costs", "tariffs", "reports"],
      keywords: "profit margin profitability lane by customer loss income expense kârlılık",
    },
  ],
};
