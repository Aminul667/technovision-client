import { TBrandProps } from "@/types";
import Image from "next/image";

const BrandCard = ({ name, image }: TBrandProps) => {
  return (
    <div className="group relative w-full h-40 rounded-2xl overflow-hidden border border-border/60 bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/30 cursor-pointer">
      {image ? (
        <>
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
          <div className="absolute inset-0 flex items-end p-4">
            <h3 className="text-white text-base font-semibold tracking-tight">
              {name}
            </h3>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center h-full">
          <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
            {name}
          </h3>
        </div>
      )}
    </div>
  );
};

export default BrandCard;