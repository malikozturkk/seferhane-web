import type { GuideCategory } from "../types";

export const portal: GuideCategory = {
  id: "portal",
  title: "Customer portal",
  description: "The area where your customers follow their own loads, documents and quotes.",
  guides: [
    {
      slug: "portal-users",
      title: "Giving a customer access to the portal",
      description: "Invite a customer representative who sees only the records of their own company.",
      purpose: "Lets your customers answer “where is my load?” and “can you send the delivery note?” by themselves.",
      when: ["When you want to give access to a customer you work with regularly", "When the contact person on the customer’s side changes"],
      who: "Company administrator",
      place: "Ayarlar & kullanıcılar › Kullanıcılar & roller (Settings & users › Users & roles)",
      plan: "external",
      sections: [
        {
          id: "davet",
          title: "Invite the customer representative",
          blocks: [
            { steps: ["Click **Kullanıcı davet et** (Invite user).", "Enter the representative’s email address.", "Choose **Dış kullanıcı** (External user) as the role (**Rol**).", "Select the company in the **Bağlı müşteri** (Linked customer) field that appears.", "Click **Davet oluştur** (Create invitation)."] },
            { shot: "user-invite-external", alt: "Inviting an external user: email, the Dış kullanıcı (External user) role and the linked customer" },
            { warning: "Choose the **Bağlı müşteri** (Linked customer) carefully. The user sees all trips and documents of the company you select." },
          ],
        },
        {
          id: "izleme",
          title: "See who has access",
          blocks: [
            { p: "The **Yönetim › Müşteri portalı** (Management › Customer portal) page lists the portal users and the companies they are linked to. To end access, use **Pasifleştir** (Deactivate) on the person’s row under **Kullanıcılar & roller** (Users & roles)." },
            { shot: "portal-panel", alt: "Customer portal page: document request link and portal users" },
            { info: "Portal users are free and do not count towards your office users." },
          ],
        },
      ],
      related: ["customer-portal", "document-links", "setup-users"],
      keywords: "external user customer login portal invitation dış kullanıcı",
    },
    {
      slug: "customer-portal",
      title: "What do your customers see in the portal?",
      description: "Trips, documents, quotes, monthly reports and complaints: the portal through your customer’s eyes.",
      purpose: "Shows you your customer’s screen, so you can introduce the portal and answer their questions.",
      when: ["When you introduce the portal to a customer", "When a customer asks “where do I find it?”", "When you want to know which information is visible and which is not"],
      who: "Your customer’s representative (external user)",
      place: "The portal that opens after the customer signs in",
      plan: "external",
      sections: [
        {
          id: "seferler",
          title: "My trips",
          blocks: [
            { p: "Customers see their active trips with the plate, route and estimated delivery. When they click a trip, they can follow which step of the journey it is on." },
            { shot: "portal-trips", alt: "Trip list in the portal: route, plate, status and delivery" },
            { shot: "portal-trip", alt: "Trip details in the portal: trip status, loading and delivery details, documents" },
          ],
        },
        {
          id: "belgeler",
          title: "Documents and POD",
          blocks: [
            { p: "Customers download the proof of delivery (POD) themselves. If a document is expected from them, they upload it here, and it arrives in your approval list." },
            { shot: "portal-documents", alt: "Documents and POD section in the portal: proofs of delivery to download and expected documents" },
          ],
        },
        {
          id: "teklifler",
          title: "Quotes",
          blocks: [
            { p: "A customer who is signed in to the portal accepts a quote right here, or rejects it and gives a reason. The answer reaches your panel as a notification." },
            { shot: "portal-quotes", alt: "Quotes in the portal: the Kabul et (Accept) and Reddet (Reject) buttons for a quote awaiting an answer" },
          ],
        },
        {
          id: "rapor-sikayet",
          title: "Service reports and complaints",
          blocks: [
            { p: "**Hizmet raporları** (Service reports) shows the number of trips and on-time deliveries month by month. A problem reported under **Şikâyetlerim** (My complaints) opens as a [claims & complaints](claims) file on your side." },
            { shot: "portal-reports", alt: "Monthly service reports in the portal" },
            { shot: "portal-complaint-add", alt: "New complaint window in the portal: related trip and description" },
          ],
        },
        {
          id: "gorunmeyenler",
          title: "What customers cannot see",
          blocks: [
            { list: ["Any record of other customers", "Trip expenses, profit and costs", "Internal notes and comments", "Internal documents that have not been checked"] },
          ],
        },
      ],
      related: ["portal-users", "document-links", "claims"],
      keywords: "customer screen load tracking download pod accept quote portal",
    },
    {
      slug: "document-links",
      title: "Document request link",
      description: "Ask a customer or recipient without an account for documents with a single link.",
      purpose: "Lets the person who holds a missing document upload it without signing in or registering.",
      when: ["When the proof of delivery is still with the customer or the recipient", "When the customer has no portal account", "When you collect the last document holding up an invoice"],
      who: "Manager and Company administrator; uploaded documents are approved by those with document approval permission",
      place: "Yönetim › Müşteri portalı › Evrak isteme bağlantısı (Management › Customer portal › Document request link)",
      plan: "external",
      sections: [
        {
          id: "olusturun",
          title: "Create and send the link",
          blocks: [
            { steps: ["Select the trip from the **Evrakı eksik sefer** (Trip with missing documents) list.", "Choose how long the link is valid (**Geçerlilik**): 3, 7, 14 or 30 days.", "Click **Bağlantı oluştur** (Create link).", "Send the address with **Kopyala** (Copy) or **WhatsApp ile gönder** (Send with WhatsApp)."] },
            { shot: "evrak-link-new", alt: "Document request link created: the address with Copy and Send with WhatsApp buttons" },
            { warning: "For security reasons the address of the link is shown only once. If you lose it, cancel the link and create a new one." },
          ],
        },
        {
          id: "karsi-taraf",
          title: "What does the other side see?",
          blocks: [
            { p: "Whoever opens the link sees your company name, the trip number and the documents expected from them. They upload each document on its own row and cannot reach any other information." },
            { shot: "evrak-link", alt: "Document upload page without sign-in: trip details and expected documents" },
          ],
        },
        {
          id: "onay",
          title: "Approve the documents you receive",
          blocks: [
            { p: "An uploaded document arrives on the **Belge & uyum › Onay bekleyenler** (Documents & compliance › Awaiting approval) tab. When you approve it, it goes into the trip file. See [Approving documents](document-compliance#onaylayin)." },
            { p: "The link closes by itself when the last requested document arrives or when it expires. To close it earlier, click **İptal et** (Cancel)." },
          ],
        },
      ],
      related: ["trip-documents", "document-compliance", "customer-portal"],
      keywords: "link request documents upload pod without login customer evrak",
    },
  ],
};
