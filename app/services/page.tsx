import { ServiceCards } from "@/components/service-cards";
import { Breadcrumb } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";

const title = "خدمات تعمیر لوازم خانگی در البرز";
const description = "عیب‌یابی و تعمیر ماشین لباسشویی، یخچال و سایدبای‌ساید و ماشین ظرفشویی در کرج و سراسر البرز.";

export const metadata = pageMetadata(title, description, "/services");

export default function Services() {
  return (
    <div className="container page">
      <Breadcrumb items={[{ label: "خدمات" }]} />
      <header className="page-heading mount"><h1>{title}</h1><p>{description}</p></header>
      <ServiceCards />
    </div>
  );
}
