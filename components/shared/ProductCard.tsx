import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export const ProductCard = () => {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3">
            <Image
              src="https://resource.logitechg.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/refreshed-g203/g203-blue-gallery-2.png?v=1"
              alt="Mouse Logitech G203"
              width={692}
              height={519}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 md:w-2/3">
            <h3 className="font-bold text-lg">Mouse Logitech G203 - $30</h3>
            <p className="text-muted-foreground text-sm mt-2">
              Con la tecnología LIGHTSYNC, un sensor para juegos y un diseño
              clásico de 6 botones, animarás tu acción y tu espacio.
            </p>
            <div className="border rounded-full self-start px-3 py-1 flex items-center gap-2 mt-4 w-fit">
              <span className="h-3 w-3 rounded-full shadow-xl bg-[#0072ce]"></span>
              <span className="text-sm font-semibold">Azul</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};