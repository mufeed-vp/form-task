
import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/src/components/ui/card";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { ComponentType } from "react";

type HomePromoItem = {
  footerId: string;
  column: number;
  title: string;
  value: string;
  icon: string;
  url: string;
};


export function HomePromo() {
  const homePromoContent: HomePromoItem[] = [
    {
      footerId: "TMF3",
      column: 0,
      title: "Fines Inquiry and Payment",
      value: "This service enables the public to inquire about and pay traffic fines reg..",
      icon: "CreditCard",
      url: "/finesInquiry"
    },
    {
      footerId: "TMF4",
      column: 0,
      title: "Example: Same Form in Radio Mode",
      value: "Example: Same Payment Form in Radio Mode",
      icon: "Truck",
      url: "/formRadioSwitcher"
    },
    {
      footerId: "TMF5",
      column: 0,
      title: "Pay Against Impound Service",
      value: "Applicants who do not wish to have their vehicles impounded due to traffic. .",
      icon: "Truck",
      url: "/PayAgainstImpoundService"
    },
  ];

  const cardRefs = useRef<HTMLDivElement[]>([]);
  const [maxHeight, setMaxHeight] = useState(0);

  useEffect(() => {
    const heights = cardRefs.current.map((card) => card?.offsetHeight || 0);
    setMaxHeight(Math.max(...heights));
  }, []);

  return (
    <section className="min-h-[calc(100vh-140px)] flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-green-600 py-4 lg:py-6 px-5 lg:px-8 rounded-[13px]">
          {homePromoContent.map((item, index) => {
            const Icon = LucideIcons[item.icon as keyof typeof LucideIcons];
            const isValidIcon =
              typeof Icon === "function" || (typeof Icon === "object" && Icon !== null);
            const RenderedIcon = isValidIcon
              ? (Icon as ComponentType<any>)
              : LucideIcons["Tag"];

            return (
              <Card
                key={item.footerId || index}
                ref={(el) => { cardRefs.current[index] = el!; }}
                style={{ height: maxHeight || "auto" }}
                className="w-full"
              >
                <CardContent className="p-3 flex flex-col justify-between h-full">
                  <div className="flex items-start gap-4">
                    <div className="bg-red-100 p-2 rounded-full">
                      <RenderedIcon className="h-6 w-6 text-primary-brand" />
                    </div>
                    <div>
                      <p className="lg:text-base text-sm font-bold">{item?.title}</p>
                      <p className="text-sm text-gray-600">
                        {item?.value.length > 100
                          ? item.value.slice(0, 100) + "..."
                          : item.value}
                      </p>
                    </div>
                  </div>

                  {/* Button aligned to right */}
                  <div className="mt-4 flex justify-end">
                    <Link
                      className="btn-brand-outline hover:bg-black rounded-full"
                      href={item?.url || "/"}
                    >
                      Inquire
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>

  );
}

