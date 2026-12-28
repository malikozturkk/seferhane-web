import type { AcademyContent } from "../types";
import { account } from "./account";
import { compliance } from "./compliance";
import { customers } from "./customers";
import { finance } from "./finance";
import { fleet } from "./fleet";
import { gettingStarted } from "./getting-started";
import { management } from "./management";
import { operations } from "./operations";
import { portal } from "./portal";
import { setup } from "./setup";

export const tr: AcademyContent = {
  /** Rehberlerin sırası: ilk girişten günlük işe, oradan ay sonuna. */
  categories: [
    gettingStarted,
    setup,
    operations,
    compliance,
    fleet,
    customers,
    finance,
    management,
    portal,
    account,
  ],
  packageNotes: {
    commercial: "Profesyonel ve Kurumsal pakette var; Başlangıç’a Ticari eklentisiyle eklenir.",
    compliance: "Profesyonel ve Kurumsal pakette var; Başlangıç’a Uyum eklentisiyle eklenir.",
    external: "Kurumsal pakette var; Profesyonel’e Dış dünya eklentisiyle eklenir.",
    analytics: "Kurumsal pakette var; Profesyonel’e Analitik & otomasyon eklentisiyle eklenir.",
  },
  setupStages: [
    {
      title: "Şirketi tanımlayın",
      description: "Giriş yapın, şirket bilgilerini ve belge kurallarını girin.",
      slugs: ["sign-in", "setup-company", "required-documents", "notifications"],
    },
    {
      title: "Ekibi ve filoyu ekleyin",
      description: "Kullanıcılar, şoförler, araçlar ve belgeleri; listeniz varsa Excel’den aktarın.",
      slugs: ["setup-users", "setup-data-import", "setup-employees", "setup-vehicles", "upload-documents"],
    },
    {
      title: "Müşterileri girin",
      description: "Müşteri kartları, anlaşmalı fiyatlar ve açık bakiyeler.",
      slugs: ["setup-customers", "tariffs", "customer-accounts"],
    },
    {
      title: "İlk seferi tamamlayın",
      description: "Seferi açın, ilerletin, kapatın ve faturaya gönderin.",
      slugs: ["first-trip", "driver-dispatch", "trip-file", "trip-documents", "trip-costs", "trip-closing", "invoices"],
    },
  ],
  routines: [
    { title: "Her gün", description: "Sefer planlayan ve yürüten ekip için", slugs: ["dashboard", "planning", "driver-dispatch", "trip-file", "trip-documents", "tasks"] },
    { title: "Her hafta", description: "Yaklaşan işleri kaçırmamak için", slugs: ["expiring-documents", "maintenance", "collections", "quotes", "claims"] },
    { title: "Ay sonunda", description: "Hesabı kapatırken ve değerlendirirken", slugs: ["invoices", "account-statement", "trip-profitability", "vehicle-costs", "reports", "driver-performance"] },
  ],
};
