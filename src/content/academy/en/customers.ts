import type { GuideCategory } from "../types";

export const customers: GuideCategory = {
  id: "customers",
  title: "Customers & quotes",
  description: "Customer card, quotes, agreed prices and meeting notes.",
  guides: [
    {
      slug: "customer-card",
      title: "Customer card",
      description: "See a customer’s trips, quotes, debt and conversations in one window.",
      purpose: "Brings together everything you should know before you talk to a customer.",
      when: ["When a customer calls and you check their situation", "Before you give a new quote", "When you discuss payment"],
      who: "Sales, Finance, Manager and Company administrator; Operations and Planning can view",
      place: "Müşteri & teklif › Müşteriler › customer row (Customers & quotes › Customers)",
      sections: [
        {
          id: "kart",
          title: "Read the card",
          blocks: [
            { shot: "customer-card", alt: "Customer card: contact details, open receivable, trips, quotes and recent conversations" },
            { list: ["**Açık alacak** (Open receivable): what the customer owes you. Open the details with **Hesap ekstresi** (Account statement).", "**Seferler** (Trips) and **Teklifler** (Quotes): the latest records; click one to open its file.", "**Son görüşmeler** (Recent conversations): notes of the team’s conversations with the customer."] },
            { info: "You only see the parts of the card you have permission for. For example, someone without permission for account balances does not see the open receivable." },
          ],
        },
        {
          id: "duzenleme",
          title: "Edit or deactivate",
          blocks: [
            { p: "Edit the card when the contact person, email or phone number changes. Remove a customer you no longer work with from the new trip and quote lists with **Pasife al** (Deactivate); their history stays as it is." },
          ],
        },
      ],
      related: ["quotes", "customer-accounts", "meeting-notes"],
      keywords: "customer details history balance inactive",
    },
    {
      slug: "quotes",
      title: "Preparing and sending a quote",
      description: "Prepare a freight quote and send the customer a link that opens with your logo.",
      purpose: "Sends the customer a quote page with your own logo instead of a PDF. You see whether they have looked at it and receive the answer in the panel.",
      when: ["When a customer asks for a price", "When you work out a price for a new lane or customer", "When you update the price of an earlier quote"],
      who: "Sales, Manager and Company administrator",
      place: "Müşteri & teklif › Teklifler (Customers & quotes › Quotes)",
      plan: "commercial",
      before: ["Your [company details and logo](setup-company) must be entered; they appear on the quote page.", "The customer’s contact email must be entered; the answer code is sent to it."],
      sections: [
        {
          id: "hazirlayin",
          title: "Prepare the quote",
          blocks: [
            { steps: ["On the **Teklifler** (Quotes) tab, click **Teklif oluştur** (Create quote).", "Check **Müşteri** (Customer), **Yetkili kişi** (Contact person) and **Yetkili e-postası** (Contact email).", "Enter the transport details: loading and delivery city (province or district, suggested as you type), vehicle type, tonnage, load and loading date.", "Enter the **Sefer fiyatı** (Trip price) excluding VAT, the **Ödeme vadesi** (Payment term) and the **Teklifin geçerlilik tarihi** (Quote valid until).", "If you like, write a short message to the customer and choose the terms of the quote. Each line becomes a separate item on the quote page.", "Save the quote."] },
            { shot: "quote-new", alt: "Create quote window: customer, route, price, payment term, validity and terms" },
          ],
        },
        {
          id: "gonderin",
          title: "Send it to the customer",
          blocks: [
            { p: "When the quote is saved, a link is created. Send it any way you like:" },
            { list: ["**Kopyala** (Copy): paste it wherever you want.", "**WhatsApp ile gönder** (Send with WhatsApp) or **E-posta ile gönder** (Send by email): opens with a ready-made message, and you send it.", "**Müşterinin göreceği sayfa** (The page the customer will see): have a look yourself before you send it."] },
            { shot: "quote-share", alt: "Quote link with the options to copy, send with WhatsApp and send by email" },
            { tip: "If the link went to the wrong person, choose **Bağlantıyı yenile** (Renew link); the old link stops working." },
          ],
        },
        {
          id: "takip",
          title: "Follow your quotes",
          blocks: [
            { shot: "quotes", alt: "Quote list: customer and route, reference, prepared by, validity, status and amount" },
            { p: "The eye icon next to the status shows that the customer has opened the page; open the quote to see how many times and when they last looked. You can change a quote that has not been accepted with **Teklifi düzenle** (Edit quote); the link stays the same and the customer sees the new version." },
          ],
        },
      ],
      related: ["quote-answers", "tariffs", "setup-company"],
      keywords: "price quote offer freight whatsapp link send pdf teklif",
    },
    {
      slug: "quote-answers",
      title: "Customer’s answer and turning a quote into a trip",
      description: "How does a customer accept a quote, and how does an accepted quote become a trip?",
      purpose: "Records the customer’s answer in a verified way and turns an accepted quote into a trip without retyping it.",
      when: ["When a customer asks “how do I approve it?”", "When a quote is accepted", "When a customer answers by phone"],
      who: "Sales, Manager and Company administrator",
      place: "Müşteri & teklif › Teklifler › quote row (Customers & quotes › Quotes)",
      plan: "commercial",
      sections: [
        {
          id: "musteri-ne-gorur",
          title: "What does your customer see?",
          blocks: [
            { p: "The link opens a page with your logo and contact details. The customer needs no account and does not have to sign in; the page is easy to read on a phone too." },
            { shot: "quote-page", alt: "Quote page as the customer sees it: company logo, route, price and accept button" },
            { shot: "quote-phone", alt: "The quote page on a phone" },
          ],
        },
        {
          id: "nasil-yanitlar",
          title: "How does the customer answer?",
          blocks: [
            { steps: ["They click **Teklifi kabul et** (Accept quote) or **Teklifi reddet** (Reject quote) on the page.", "They enter their name and, if they like, a note.", "They click **Onay kodu gönder** (Send confirmation code). A 6-digit code is sent to the email address in the quote.", "They enter the code and confirm their answer."] },
            { shot: "quote-code", alt: "Accepting the quote: full name, note and the send confirmation code button" },
            { info: "Even if the link is forwarded to someone else, only a person who can read the email address in the quote can answer." },
          ],
        },
        {
          id: "sefere-donusturme",
          title: "Turn an accepted quote into a trip",
          blocks: [
            { steps: ["When the customer accepts, you receive a notification and the quote becomes **Kabul edildi** (Accepted).", "Open the quote and click **Sefere dönüştür** (Turn into trip).", "The customer, route and price are filled in. Choose the dates and the vehicle and create the trip."] },
            { shot: "quote-accepted", alt: "Accepted quote: the customer’s answer and the turn into trip button" },
            { p: "If the customer answered by phone, you do not have to wait for the code: choose **Müşteri kabul etti, sefere dönüştür** (Customer accepted, turn into trip) or **Müşteri reddetti** (Customer rejected) yourself." },
            { warning: "A quote that has been accepted or turned into a trip cannot be changed. If the price changed, prepare a new quote." },
          ],
        },
      ],
      related: ["quotes", "first-trip", "loads"],
      keywords: "accept reject quote confirmation code customer approval turn into trip teklif",
    },
    {
      slug: "tariffs",
      title: "Rates and agreed prices",
      description: "Record the lane prices you agreed with a customer and have the freight filled in when you open a trip.",
      purpose: "Keeps agreed prices by lane. You no longer have to remember the price or look it up when you open a trip, and you update all of them together when prices go up.",
      when: ["When you agree on prices with a customer for a period", "When prices go up", "When you want to use the right freight for a trip"],
      who: "Sales, Manager and Company administrator",
      place: "Müşteri & teklif › Tarifeler (Customers & quotes › Rates)",
      plan: "commercial",
      sections: [
        {
          id: "ekleyin",
          title: "Add a rate",
          blocks: [
            { steps: ["On the **Tarifeler** (Rates) tab, click **Tarife ekle** (Add rate).", "Choose the **Müşteri** (Customer) and enter the loading and delivery city; province and district names are suggested as you type.", "Choose the **Araç tipi** (Vehicle type) and the **Geçerlilik bitişi** (Valid until).", "Enter the **Anlaşılan fiyat** (Agreed price) per trip, excluding VAT.", "Click **Tarifeyi ekle** (Add the rate)."] },
            { shot: "tariff-add", alt: "Add rate window: customer, loading and delivery city, vehicle type, valid until and agreed price" },
            { shot: "tariffs", alt: "Rate list: checkboxes, customer, lane, validity, status and agreed price" },
            { p: "Do not retype a rate that has expired: click its row and choose a new **Geçerlilik bitişi** (Valid until) date." },
          ],
        },
        {
          id: "zam",
          title: "Raise prices in bulk",
          blocks: [
            { steps: ["Tick the rates to be raised with the checkboxes at the start of the rows. For all rates of one customer, first select the customer with **Filtrele** (Filter), then tick them all with the checkbox in the header.", "Click **Zam yap** (Raise prices).", "Enter the **Zam oranı (%)** (Increase in %) and the **Başlangıç tarihi** (Start date). For a discount, enter a negative number (for example -5).", "If the new prices cover a new period, choose a **Yeni bitiş tarihi** (New end date); if you leave it empty, each rate keeps its own end date.", "Check the old and new price in the sample row and click **Zammı uygula** (Apply increase)."] },
            { shot: "tariff-raise", alt: "Raise prices window: percentage, start date, new end date and a sample with the old and new price" },
            { p: "The old prices end one day before the start date. A trip loaded before that date gets the old price, and a trip loaded after it gets the new one." },
          ],
        },
        {
          id: "kullanim",
          title: "Use it when you open a trip",
          blocks: [
            { p: "When you choose the same customer, lane and vehicle type in the [new trip](first-trip), [load request](loads) and [quote](quotes) windows, the price is filled in automatically. You are free to enter another price; **Bu fiyatı kullan** (Use this price) brings the agreed one back." },
            { info: "Changing or raising a rate later does not affect the freight of trips that are already open." },
          ],
        },
      ],
      related: ["first-trip", "quotes"],
      keywords: "price list agreement lane price increase percentage bulk price update discount contract tarife zam",
    },
    {
      slug: "meeting-notes",
      title: "Meeting notes",
      description: "Record your conversations with customers in short notes so that the team works with the same information.",
      purpose: "Moves conversations with customers out of people’s memory and links them to the customer card.",
      when: ["When you talk to a customer about price, payment terms or a complaint", "After a customer visit", "When the account manager changes"],
      who: "Sales, Manager and Company administrator",
      place: "Müşteri & teklif › Görüşme notları (Customers & quotes › Meeting notes)",
      sections: [
        {
          id: "ekleyin",
          title: "Add a note",
          blocks: [
            { steps: ["On the **Görüşme notları** (Meeting notes) tab, click **Görüşme notu ekle** (Add meeting note).", "Choose the **Müşteri** (Customer), the **Görüşme tarihi** (Meeting date) and the **Görüşme şekli** (Type of meeting): phone, face to face, email, WhatsApp or online meeting.", "Enter the **Konu** (Subject) and what was discussed; if there is a next step, add it too.", "Click **Notu kaydet** (Save note). The note also appears on the customer card."] },
            { shot: "note-add", alt: "Add meeting note window: customer, meeting date, type of meeting, subject and note" },
            { shot: "notes", alt: "List of meeting notes" },
            { tip: "If the note leads to work, create a [task](tasks) as well; a note does not remind you, a task does." },
          ],
        },
      ],
      related: ["customer-card", "tasks"],
      keywords: "crm meeting visit phone call note görüşme",
    },
  ],
};
