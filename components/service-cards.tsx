import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Refrigerator, WashingMachine, Waves } from "lucide-react";
import { services } from "@/lib/services";

const icons = { washer: WashingMachine, fridge: Refrigerator, dishwasher: Waves };

export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((service, index) => {
        const Icon = icons[service.key];
        return (
          <Link href={`/services/${service.slug}`} key={service.key} className={`service-card reveal delay-${index}`}>
            <div className={`service-photo photo-${service.key}`}>
              <Image src={service.image} fill sizes="(max-width: 640px) 90vw, (max-width: 900px) 45vw, 370px" alt={service.device} />
            </div>
            <div className="service-card-body">
              <span className="tile-icon"><Icon size={22} strokeWidth={1.8} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="text-link">جزئیات خدمت <ArrowLeft size={16} /></span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
