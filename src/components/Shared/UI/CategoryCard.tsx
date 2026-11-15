import { TCategoryProps } from "@/types";
import Image from "next/image";

const CategoryCard = ({ name, image, categoryType }: TCategoryProps) => {
  return (
    <div className="group relative w-52 h-64 rounded-3xl overflow-hidden shadow-md transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer">
      {/* Background Image */}
      {image ? (
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted" />
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

      {/* Badge */}

      <div className="absolute top-3 right-3 bg-linear-to-r from-destructive to-warning text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-wider shadow-lg">
        {categoryType}
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <h3 className="text-white text-lg font-semibold tracking-tight leading-tight">
          {name}
        </h3>
        <p className="text-muted-foreground/60 text-xs mt-1.5 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          Explore collection &rarr;
        </p>
      </div>
    </div>
  );
};

export default CategoryCard;
