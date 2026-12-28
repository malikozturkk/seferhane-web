import type { GuideCategory } from "../types";

export const fleet: GuideCategory = {
  id: "fleet",
  title: "Fleet & team",
  description: "Vehicle card, costs, maintenance; leave, advances and driver performance.",
  guides: [
    {
      slug: "vehicle-card",
      title: "Vehicle card and driver assignment",
      description: "Manage a vehicle’s driver, trailer, mileage, documents and service plan in one window.",
      purpose: "Brings everything about a vehicle together in one window. This is where you change the driver and trailer and update the mileage.",
      when: ["When you assign a new driver or change the driver", "When you attach a trailer to a tractor unit", "When you update the mileage", "When you check a vehicle’s documents, maintenance or costs"],
      who: "Fleet, Manager and Company administrator; Operations and Planning can view",
      place: "Filo & bakım › Araçlar › vehicle row (Fleet & maintenance › Vehicles)",
      sections: [
        {
          id: "kart",
          title: "Read the card",
          blocks: [
            { shot: "vehicle-card", alt: "Vehicle card: status, driver, trailer, mileage, next service, service interval and linked documents" },
            { p: "The **Bağlı belgeler** (Linked documents) section shows the vehicle’s documents with the time left; an expired document is red. A required document that was never uploaded is marked **Eksik** (Missing). Click a document’s name to open it." },
          ],
        },
        {
          id: "sofor",
          title: "Change the driver",
          blocks: [
            { steps: ["Click the vehicle’s row to open the card.", "Choose the new driver from the list in the middle of the card; it is saved as soon as you choose.", "If the assignment is temporary, enter the end date in the field next to it. If you leave it empty, the assignment has no end date."] },
            { info: "This change applies to the vehicle’s trips from now on. To change the driver of a single trip only, do it in the [trip file](trip-changes)." },
          ],
        },
        {
          id: "dorse",
          title: "Attach a trailer to a tractor unit",
          blocks: [
            { p: "Trailers are added to your fleet with their own plate too ([vehicle type: Dorse](setup-vehicles#dorse)), so their inspection and maintenance are tracked separately." },
            { steps: ["Open the card of the tractor unit.", "Choose the trailer from the list below the driver; it is saved as soon as you choose.", "When the trailer changes, choose the new one in the same place."] },
            { list: ["The load travels in the trailer, so **the body type and capacity are read from the trailer**.", "If the trailer’s inspection has expired or the trailer is in maintenance, the tractor unit cannot be put on a trip.", "A trailer is attached to one tractor unit at a time; if you choose it for another one, it is detached from the first."] },
          ],
        },
        {
          id: "kilometre",
          title: "Update the mileage",
          blocks: [
            { p: "Enter the new value with **Km güncelle** (Update km). The return mileage entered when a trip is closed is also written to the card automatically. Mileage cannot go down." },
          ],
        },
        {
          id: "durum",
          title: "Put a vehicle in maintenance or change its details",
          blocks: [
            { p: "Use **Kartı düzenle** (Edit card) to change the plate, type, capacity and **Durum** (Status). While a vehicle is in the workshop, set its status to **Bakımda** (In maintenance): it does not appear free in planning and cannot be assigned to a trip." },
            { shot: "vehicle-maintenance-until", alt: "Editing the vehicle card: status in maintenance, return date 30 December 2026" },
            { p: "If you also enter the **Bakımdan dönüş tarihi** (Return from maintenance), the vehicle becomes **Müsait** (Available) by itself on that day, and you can already plan trips for the days after it. If you do not enter a date, you change the status yourself when the vehicle leaves the workshop." },
          ],
        },
      ],
      related: ["maintenance", "vehicle-costs", "offboarding"],
      keywords: "change driver assignment mileage vehicle details attach trailer in maintenance return date araç kartı",
    },
    {
      slug: "vehicle-costs",
      title: "Vehicle costs",
      description: "Fuel, service, tyres, insurance… enter what you spend on each vehicle and see it in charts.",
      purpose: "Shows what each vehicle costs you per month or per year. You notice early when a vehicle is becoming more expensive.",
      when: ["When a service, tyre or insurance invoice arrives", "When you compare the costs of your vehicles", "When you decide whether to sell a vehicle"],
      who: "Fleet, Finance, Manager and Company administrator",
      place: "Filo & bakım › Araç maliyetleri (Fleet & maintenance › Vehicle costs)",
      sections: [
        {
          id: "masraf-ekleyin",
          title: "Add a cost",
          blocks: [
            { steps: ["Click **Masraf ekle** (Add cost).", "Choose the **Araç** (Vehicle) and the **Masraf kalemi** (Cost item): fuel, service & repair, tyres, inspection, comprehensive insurance, motor liability insurance, tolls & bridges, fines or other.", "Enter **Tarih** (Date) and **Tutar** (Amount).", "If you like, add a short description and a photo of the invoice or receipt.", "Click **Masrafı ekle** (Add the cost)."] },
            { shot: "vehicle-expense", alt: "Add cost window: vehicle, cost item, date, amount, description and invoice / receipt field" },
            { warning: "Do not enter road expenses here that you have already entered in a trip file; the same spending would count twice. See [Trip expenses](trip-costs)." },
          ],
        },
        {
          id: "ekstre",
          title: "Upload the fuel card or toll statement",
          blocks: [
            { p: "Instead of typing fuel and tolls one by one, upload the statement from your provider as it is. The panel puts each row in the right place by plate and day: if the vehicle was on a trip that day it becomes a trip expense, otherwise a vehicle cost." },
            { steps: ["Click **Ekstre yükle** (Upload statement) and choose **Yakıt kartı ekstresi** (Fuel card statement) or **HGS ekstresi** (Toll statement).", "Drop the Excel or CSV file. The columns are matched automatically.", "Read the result: how many rows will be processed, how many go to trips and how many to vehicles.", "Click the **Satırı içe aktar** (Import rows) button."] },
            { shot: "statement-check", alt: "Upload fuel card statement window: rows to process, amounts for trips and vehicles, a row that cannot be imported and a warning about fuel entered manually" },
            { list: ["**Rows that cannot be imported:** rows with a plate that is not in your fleet are left out. Get them as a separate file with **Bu satırları indir** (Download these rows).", "**Things to know:** you are warned if a trip already has a fuel expense entered manually; if both are the same purchase, delete one of them.", "**If you upload the same statement twice,** the rows are not written again.", "**If you upload the wrong file,** open the same window again and choose **Geri al** (Undo) in the **Son aktarımlar** (Recent imports) list at the bottom; all expenses from that statement are removed."] },
          ],
        },
        {
          id: "grafikler",
          title: "Read the charts",
          blocks: [
            { p: "Use the selections at the top to narrow down the vehicle, cost item and period: weekly, monthly, yearly or a custom range. All charts and totals follow your selection." },
            { shot: "vehicle-costs", alt: "Vehicle costs: vehicle, item and period selection, total cost, average per vehicle and upcoming services" },
            { shot: "vehicle-costs-charts", alt: "Charts of cost per vehicle and breakdown by cost item" },
          ],
        },
        {
          id: "liste",
          title: "List or correct the records",
          blocks: [
            { p: "The **Liste** (List) view shows every cost row by row. Type a plate or a word from the description in the search field to find what you need." },
            { shot: "vehicle-costs-list", alt: "Cost list: search field, date, plate, item, description, invoice / receipt and amount" },
            { p: "Open a cost that was entered incorrectly and correct it with **Düzenle** (Edit). If it should not exist at all, choose **Masrafı iptal et** (Cancel cost); it is removed from the totals." },
          ],
        },
      ],
      related: ["maintenance", "vehicle-card", "trip-costs"],
      keywords: "cost expense fuel tyre insurance fine service cost per km statement fuel card toll hgs upload masraf ekstre",
    },
    {
      slug: "maintenance",
      title: "Service plan",
      description: "Set the service interval once; the panel works out the next service and reminds you when it is close.",
      purpose: "Keeps periodic services from being forgotten. You set the interval once; after every service the next date and mileage are filled in automatically.",
      when: ["When you add a new vehicle", "When a vehicle goes in for service and comes back", "When you prepare the monthly service schedule"],
      who: "Fleet, Manager and Company administrator",
      place: "Filo & bakım › Araç maliyetleri › Sıradaki bakımlar (Fleet & maintenance › Vehicle costs › Upcoming services)",
      sections: [
        {
          id: "aralik",
          title: "Set a service interval for the whole fleet",
          blocks: [
            { p: "You do not have to plan vehicles one by one. For example, it is enough to say “every 60,000 kilometres or every 12 months” for all tractor units." },
            { steps: ["On the **Sıradaki bakımlar** (Upcoming services) card, click **Bakım aralığı ver** (Set service interval).", "Under **Araçlar** (Vehicles), choose all vehicles, or only the tractor units, trucks, trailers or service vehicles.", "Fill in **Kaç kilometrede bir?** (Every how many kilometres?) and **Kaç ayda bir?** (Every how many months?). If you enter both, the service is due when the first of them is reached.", "Click **Aralığı kaydet** (Save interval)."] },
            { shot: "service-interval", alt: "Set service interval window: tractor units, every 60,000 kilometres, every 12 months" },
            { info: "For vehicles without a service plan, the next service is calculated starting from today. Vehicles that already have a plan keep it; the interval applies after their next service." },
            { tip: "To set it for only a few vehicles, tick their rows in the **Araçlar** (Vehicles) list and use **Bakım aralığı ver** (Set service interval) above the list." },
          ],
        },
        {
          id: "planlayin",
          title: "Plan the service of a single vehicle",
          blocks: [
            { steps: ["Click **Bakım planla** (Plan service) and choose the **Araç** (Vehicle).", "Check the vehicle’s interval.", "If you know when the last service was done, enter the **Sıradaki bakım tarihi** (Next service date) or the **Sıradaki bakım kilometresi** (Next service mileage). If you leave them empty, the interval counts from today.", "Click **Planı kaydet** (Save plan)."] },
            { shot: "maintenance-plan", alt: "Plan service window: vehicle, service interval, next service date and mileage" },
          ],
        },
        {
          id: "takip",
          title: "Follow the upcoming services",
          blocks: [
            { shot: "vehicle-maintenance", alt: "Upcoming services list: services due and approaching, with service done buttons" },
            { p: "The list shows the nearest service at the top. For services based on mileage to work properly, the mileage of the vehicles must be up to date; the return mileage entered when a trip is closed does this for you." },
            { info: "You are notified 15 days or 1,000 kilometres before a service. Vehicles that are due also appear on the [Overview](dashboard) page." },
          ],
        },
        {
          id: "yapildi",
          title: "Complete a service",
          blocks: [
            { steps: ["Click **Bakım yapıldı** (Service done) next to the vehicle in the list. The cost window opens with **Periyodik bakım yapıldı** (Periodic service done) ticked.", "Enter the date and amount and add the invoice.", "Check the next service shown at the bottom; it is calculated from the interval.", "Click **Masrafı ekle** (Add the cost). The amount is added to the vehicle’s costs and the new service joins the list."] },
            { shot: "maintenance-done", alt: "Cost window with periodic service done ticked: date, amount and the next service calculated automatically" },
            { p: "If the vehicle has no interval, the panel asks for the date and mileage of the next service in this window." },
            { tip: "If the vehicle stays in the workshop, set its status to **Bakımda** (In maintenance) on the [vehicle card](vehicle-card), so that it is not put on a trip by mistake during that time." },
          ],
        },
      ],
      related: ["vehicle-costs", "vehicle-card", "automation"],
      keywords: "maintenance service periodic oil change reminder mileage service interval bulk service plan bakım",
    },
    {
      slug: "leaves",
      title: "Leave",
      description: "Enter and approve employee leave, and keep trips from being assigned to a driver on leave.",
      purpose: "Brings leave requests together in one list and connects them to planning: a driver on approved leave cannot be assigned to a trip on those days.",
      when: ["When an employee asks for leave", "When you plan holidays and the summer period", "When you want to know why a driver cannot be assigned"],
      who: "HR, Manager and Company administrator",
      place: "Çalışanlar & İK › İzinler (Employees & HR › Leave)",
      plan: "compliance",
      sections: [
        {
          id: "talep",
          title: "Enter a leave request",
          blocks: [
            { steps: ["On the **İzinler** (Leave) tab, click **İzin ekle** (Add leave).", "Choose the **Çalışan** (Employee) and mark the dates on the calendar, or type them.", "If **Onaylayan** (Approver) stays on **Tüm yöneticiler** (All managers), anyone with approval permission can approve; if you choose one person, only that person can.", "Enter the reason under **Açıklama** (Description), such as annual leave or sick leave.", "Click **İzni kaydet** (Save leave). The people who can approve it are notified."] },
            { shot: "leave-add", alt: "Add leave window: employee, leave dates, approver and description" },
          ],
        },
        {
          id: "onay",
          title: "Answer the request",
          blocks: [
            { p: "Click the request in the list and check the dates. Choose **İzni onayla** (Approve leave) if it is fine, or **İzni iptal et** (Cancel leave) if it is not; if the dates need to change, correct them with **Düzenle** (Edit)." },
            { shot: "leave-approve", alt: "Leave awaiting approval: dates, description and the cancel leave and approve leave buttons" },
            { shot: "leaves", alt: "Leave list: employee, approver, leave dates and status" },
          ],
        },
        {
          id: "planlama",
          title: "Effect on planning",
          blocks: [
            { list: ["**Approved leave:** the driver cannot be assigned to a trip on those days.", "**Leave awaiting approval:** the assignment can be made, but a warning is shown."] },
          ],
        },
      ],
      related: ["vehicle-check", "setup-employees", "advances"],
      keywords: "leave annual leave sick leave approval holiday izin",
    },
    {
      slug: "advances",
      title: "Advances",
      description: "See in one account what each employee was given, has spent and still holds.",
      purpose: "Every employee has a single advance account. Advances given, expenses paid on the road and amounts returned are gathered in the same account, so you always know who owes what.",
      when: ["When you give an advance to an employee", "When you settle up with a driver", "When you prepare the payroll at the end of the month"],
      who: "HR, Manager and Company administrator",
      place: "Çalışanlar & İK › Avanslar (Employees & HR › Advances)",
      plan: "compliance",
      sections: [
        {
          id: "liste",
          title: "Follow the accounts",
          blocks: [
            { shot: "advances", alt: "Advance accounts: employee, given, spent, settled, remaining and last movement" },
            { list: ["**Verilen** (Given): all advances you gave the employee.", "**Harcanan** (Spent): trip expenses entered with **Şoför ödedi** (Paid by driver).", "**Kapatılan** (Settled): amounts returned or paid in cash.", "**Kalan** (Remaining): yellow means the employee has money to return; red means there is money to pay to the employee."] },
          ],
        },
        {
          id: "avans-verin",
          title: "Give an advance",
          blocks: [
            { steps: ["On the **Avanslar** (Advances) tab, click **Avans ver** (Give advance).", "Choose the employee and enter the amount.", "If you like, add the bank receipt or the signed document and write a note in the description (for example “to be deducted from the January salary”).", "Click **Avansı kaydet** (Save advance)."] },
            { shot: "advance-add", alt: "Give advance window: employee, amount, receipt and description" },
            { p: "An advance given from a trip file is written to the same account; you do not enter it in two places." },
          ],
        },
        {
          id: "hareketler",
          title: "Look at the movements and settle the account",
          blocks: [
            { p: "Click an employee to open all movements of their account: advances, road expenses, settlements and the trips they came from." },
            { shot: "advance-account", alt: "A driver’s advance account: given, spent, amount to be returned and movements by trip" },
            { list: ["**Hesabı kapat** (Settle account): when you receive or pay the remaining money in cash. If you did not receive all of it, enter the amount you received; the rest stays in the account.", "**Düzenle** (Edit): corrects the amount or date of an advance that was entered incorrectly.", "**Geri al** (Reverse): removes a wrong record from the account."] },
            { info: "Road expenses are corrected in the [trip file](trip-costs); when you change them there, the account is updated too." },
          ],
        },
      ],
      related: ["trip-closing", "leaves"],
      keywords: "advance salary driver debt settle account receipt spent remaining avans",
    },
    {
      slug: "driver-performance",
      title: "Driver performance",
      description: "See each driver’s on-time delivery rate and number of claims over the last 90 days.",
      purpose: "Lets you compare drivers by the same measure and gives you data for decisions on bonuses, training and work distribution.",
      when: ["In monthly or quarterly reviews", "When you calculate bonuses", "When you identify training needs"],
      who: "HR, Manager and Company administrator",
      place: "Çalışanlar & İK › Performans (Employees & HR › Performance)",
      plan: "compliance",
      sections: [
        {
          id: "puan",
          title: "How is the score calculated?",
          blocks: [
            { shot: "performance", alt: "Driver performance list: number of deliveries, on-time rate, number of claims / complaints and performance score" },
            { p: "**Score = on-time delivery percentage − 10 points for each claim or complaint.** Trips delivered in the last 90 days are included. For example, a driver with 95 percent on-time deliveries and one claim has a score of 85." },
            { info: "The score cannot be changed by hand; it is calculated from the delivery times of the trips and the claim records. For a correct result, enter the actual delivery times." },
          ],
        },
      ],
      related: ["trip-file", "claims", "reports"],
      keywords: "performance score bonus driver review on-time delivery",
    },
    {
      slug: "offboarding",
      title: "Employees who leave and vehicles you sell",
      description: "Remove an employee or a vehicle from the lists without losing the history.",
      purpose: "Prevents a driver who no longer works for you, or a vehicle you no longer own, from being used for new work, and keeps their records in past trips.",
      when: ["When an employee leaves the company", "When a vehicle is sold or its lease ends"],
      who: "HR (employee), Fleet (vehicle), Manager and Company administrator",
      place: "Employee card and vehicle card",
      sections: [
        {
          id: "calisan",
          title: "Record that an employee has left",
          blocks: [
            { steps: ["Click the person in the **Çalışanlar** (Employees) list.", "In the **İşten ayrılış** (Leaving the company) section, enter the **İşe çıkış tarihi** (Last working day).", "Click **Çıkışı kaydet** (Save departure)."] },
            { shot: "employee-card", alt: "Employee card with the leaving section and the save departure button" },
            { p: "The person becomes **Ayrıldı** (Left) and can no longer be assigned to trips. If they sign in to the panel, [deactivate their user too](setup-users); these are two separate records." },
          ],
        },
        {
          id: "arac",
          title: "Remove a vehicle from the fleet",
          blocks: [
            { steps: ["Open the vehicle card and click **Filodan çıkar** (Remove from fleet).", "Enter the **Çıkış tarihi** (Removal date) and, if you like, the reason.", "Confirm with **Filodan çıkar** (Remove from fleet)."] },
            { p: "The vehicle disappears from the planning board and the vehicle lists and no longer counts towards the vehicles in your plan. Its trips and costs stay in the reports. To find it later, use **Filtrele › Filo kaydı** (Filter › Fleet record) in the vehicle list; you can bring it back with **Filoya geri al** (Return to fleet) on its card." },
          ],
        },
      ],
      related: ["setup-employees", "vehicle-card", "setup-users"],
      keywords: "leave company left vehicle sale remove from fleet",
    },
  ],
};
