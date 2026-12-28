import type { GuideCategory } from "../types";

export const compliance: GuideCategory = {
  id: "compliance",
  title: "Documents & compliance",
  description: "Expiry tracking, approvals, transit permit quotas and quality records.",
  guides: [
    {
      slug: "document-compliance",
      title: "Tracking, renewing and approving documents",
      description: "Follow vehicle, driver and company documents in one list; upload the new version and approve it.",
      purpose: "Shows the validity of all documents in a single list. The old version of a renewed document stays in the archive.",
      when: ["When a document has expired or is about to", "When someone on the team uploads a document that needs approval", "When you are asked to present a document in an audit"],
      who: "Fleet, Quality, Manager and Company administrator approve; Operations and HR upload",
      place: "Uyum & belge › Belge & uyum (Compliance & documents › Documents & compliance)",
      sections: [
        {
          id: "liste",
          title: "Read the list",
          blocks: [
            { shot: "documents", alt: "List of all documents: expired inspection, insurance documents about to expire" },
            { p: "The most urgent document is at the top. The four boxes above show how many documents are missing, expired, about to expire and awaiting approval; old versions are on the **Arşiv** (Archive) tab." },
          ],
        },
        {
          id: "yenileyin",
          title: "Renew a document",
          blocks: [
            { steps: ["Click the document’s row.", "Click **Yenile** (Renew).", "Enter the new **Bitiş tarihi** (Expiry date) and choose the new file.", "Save. The document gets a new version number (v2, v3…)."] },
            { info: "The old version stays valid until the new one is approved. After approval the old one moves to the archive automatically; you do not need to delete it." },
            { tip: "If the dates of many documents changed at once (for example fleet insurance), do not open them one by one; [import the expiry dates from Excel](upload-documents#excelden)." },
          ],
        },
        {
          id: "onaylayin",
          title: "Approve pending documents",
          blocks: [
            { shot: "documents-approval", alt: "Awaiting approval tab: an inspection document and a psychometric report" },
            { steps: ["Open the **Onay bekleyenler** (Awaiting approval) tab.", "Click the document and check its content with **Dosyayı indir** (Download file).", "If the expiry date and the file are correct, click **Onayla** (Approve).", "If the file is wrong use **Dosyayı değiştir** (Replace file); if a detail is wrong, correct it with **Düzenle** (Edit)."] },
            { shot: "document-detail", alt: "Inspection document awaiting approval: file, version, history and the approve button" },
            { warning: "A document that has not been approved does not count as valid. If a vehicle has just passed its inspection but the document is not approved and the old one has expired, the vehicle cannot be assigned to a trip." },
          ],
        },
        {
          id: "bilgi-duzeltme",
          title: "A document you no longer need",
          blocks: [
            { p: "**Arşivle** (Archive) in the document’s window removes it from the list. The document is not deleted; you can always open it from the **Arşiv** (Archive) tab." },
          ],
        },
      ],
      related: ["expiring-documents", "upload-documents", "vehicle-check"],
      keywords: "document renew approve version archive inspection insurance validity belge onayla yenile",
    },
    {
      slug: "expiring-documents",
      title: "Missing and expiring documents",
      description: "See which documents need your attention before they become a problem.",
      purpose: "Lists separately the documents that expire within 30 days and the required documents that were never uploaded.",
      when: ["When you do your weekly document check", "When you plan inspection and insurance appointments", "When a vehicle shows a warning in planning"],
      who: "Fleet, Quality, HR, Manager and Company administrator",
      place: "Belge & uyum › Eksik belgeler, Süresi yaklaşanlar (Documents & compliance › Missing documents, Expiring soon)",
      sections: [
        {
          id: "suresi-yaklasanlar",
          title: "Expiring soon",
          blocks: [
            { shot: "documents-expiring", alt: "Documents expiring soon: insurance and inspection with the number of days left" },
            { p: "The list shows documents that have expired or will expire within the next 30 days, with the number of days left. If a new one has been uploaded but not approved, the row says **Yenisi onay bekliyor** (New version awaiting approval)." },
          ],
        },
        {
          id: "eksikler",
          title: "Missing documents",
          blocks: [
            { p: "Documents that are in the [required documents](required-documents) list but do not exist at all for a vehicle, trailer or driver appear here. The **Yükle** (Upload) button on the row opens the window with the document name and owner filled in." },
            { shot: "documents-missing", alt: "Missing documents: a trailer without an inspection and a driver without an SRC certificate" },
          ],
        },
        {
          id: "hatirlatmalar",
          title: "When does the panel warn you?",
          blocks: [
            { list: ["A notification is sent 30 and 7 days before expiry.", "15 days before expiry, a renewal task is created for the person responsible for the document.", "When the new document is uploaded, the task is completed automatically."] },
            { p: "You can change these times or add new rules. See [Automation](automation). To see the next 60 or 90 days together, open the [documents & compliance report](reports#belge-raporu)." },
          ],
        },
      ],
      related: ["document-compliance", "required-documents", "automation"],
      keywords: "expired expiring missing paperwork reminder inspection appointment eksik süresi yaklaşan",
    },
    {
      slug: "permit-quotas",
      title: "Transit permit quotas",
      description: "Track the yearly use of your ECMT (UBAK), transit and bilateral permits.",
      purpose: "Shows how many permits you have for each country and how many you have used, and warns you before they run out.",
      when: ["When the new quota arrives at the start of the year", "When you plan international trips", "When you use a permit"],
      who: "Fleet, Quality, Manager and Company administrator",
      place: "Belge & uyum › Geçiş belgesi kotaları (Documents & compliance › Transit permit quotas)",
      plan: "compliance",
      sections: [
        {
          id: "ekleyin",
          title: "Add a quota",
          blocks: [
            { steps: ["On the **Geçiş belgesi kotaları** (Transit permit quotas) tab, click **Kota ekle** (Add quota).", "Enter the **Ülke** (Country), **Ülke kodu** (Country code) and **Belge türü** (Permit type).", "Enter the **Yıl** (Year), the **Yıllık kota** (Yearly quota) and the number used so far (**Kullanılan**).", "Choose the **Sorumlu** (Responsible person) and click **Kotayı ekle** (Add the quota)."] },
            { shot: "quota-add", alt: "Add quota window: country, permit type, year, yearly quota and number used" },
          ],
        },
        {
          id: "guncelleyin",
          title: "Update the usage",
          blocks: [
            { shot: "quotas", alt: "Transit permit quotas: threshold warning for the ECMT quota for Germany" },
            { p: "As you use permits, click the row and increase the number used (**Kullanılan**). When usage reaches 85 percent of the yearly quota, the status becomes **Eşik aşıldı** (Threshold exceeded) and the team is notified." },
            { info: "You enter the number used yourself; opening a trip does not reduce the quota automatically." },
          ],
        },
      ],
      related: ["international-trips", "document-compliance"],
      keywords: "ecmt ubak transit bilateral permit quota dozvola",
    },
    {
      slug: "quality",
      title: "Quality and audits",
      description: "Manage your audits, non-conformities, training and procedures in one place.",
      purpose: "Keeps the records an auditor asks for in order, for companies that hold a quality certificate or are preparing for one.",
      when: ["When you plan an internal audit", "When you take action so that a mistake does not happen again", "When you record driver training", "When you prepare for a quality audit"],
      who: "Quality, Manager and Company administrator",
      place: "Uyum & belge › Kalite & denetim (Compliance & documents › Quality & audits)",
      plan: "compliance",
      sections: [
        {
          id: "denetimler",
          title: "Audits",
          blocks: [
            { steps: ["Click **Denetim oluştur** (Create audit); enter the name, reference (warehouse, vehicle…), responsible person and date.", "On the day of the audit, open the record and tick the items on the checklist.", "When you finish, click **Denetimi tamamla** (Complete audit)."] },
            { shot: "quality", alt: "Quality and audits page: audit list, open non-conformities and training rates" },
            { shot: "quality-audit", alt: "Audit record: checklist, history and the complete audit button" },
          ],
        },
        {
          id: "uygunsuzluk",
          title: "Non-conformity and CAPA",
          blocks: [
            { p: "A non-conformity is recorded when something was not done as it should be; the action taken so that it does not happen again is the CAPA (**DÖF** in Turkish)." },
            { steps: ["On the **Uygunsuzluk & DÖF** (Non-conformity & CAPA) tab, click **Uygunsuzluk kaydı** (Non-conformity record); enter what happened, the responsible person and the target date.", "When you find the cause, open the record and fill in **Kök neden** (Root cause).", "Write the action you took in **Yapılan işlem** (Action taken).", "Click **DÖF’ü kapat** (Close CAPA)."] },
            { shot: "quality-nonconformity", alt: "Non-conformity and CAPA tab: records under review and completed" },
            { shot: "quality-capa", alt: "Non-conformity record: root cause, action taken and the close CAPA button" },
            { info: "The record does not close until the root cause and the action taken are entered; this is exactly what auditors look for." },
          ],
        },
        {
          id: "egitimler",
          title: "Training",
          blocks: [
            { p: "On the **Eğitimler** (Training) tab, click **Eğitim planla** (Plan training) and choose the participants; the **Tüm şoförler** (All drivers) button adds every driver at once. After the training choose **Eğitim tamamlandı** (Training completed); the record also appears on each participant’s [employee card](setup-employees)." },
            { shot: "quality-training", alt: "Training tab: planned ADR training and completed load securing training" },
          ],
        },
        {
          id: "sop",
          title: "SOP library",
          blocks: [
            { p: "Stores your written work instructions (procedures) with their department and publication date. Upload the file with **Prosedür ekle** (Add procedure) and click **Yayınla** (Publish) when it is ready." },
            { shot: "quality-sop", alt: "SOP library: published procedures and procedures in preparation" },
          ],
        },
      ],
      related: ["claims", "setup-employees", "tasks"],
      keywords: "audit capa non-conformity training sop procedure iso quality root cause döf",
    },
  ],
};
