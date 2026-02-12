import Image from "next/image";
import item from "@/public/assets/icons/item-1.svg";
import Link from "next/link";
import { ROUTES } from "@/src/types/constants/routes";
import { useParams, usePathname } from "next/navigation";

interface ItemsCardProps {
  title: string;
  floor: string;
  space: string;
  image: string;
}
const ItemCard = ({ floor, space, title, image }: ItemsCardProps) => {
  const params = useParams();
  const pathname = usePathname();
  const href = ROUTES.PROPERTY.ITEM_DETAILS(
    params.id as string,
    "dummmy" as string,
  );
  return (
    <Link href={href}>
      <div className="flex gap-5 items-center py-6 border-b cursor-pointer">
        <Image
          src={item}
          alt="Item Image"
          className="rounded-xl"
          width={55}
          height={55}
        />
        <div className="flex flex-col gap-1  ">
          <h1 className="text-base sm:text-lg">{title}</h1>
          <div className="flex gap-2 items-center">
            <p className="text-grey-50 text-sm sm:text-base">{floor}</p>
            <p className="bg-grey-50 w-1 h-1 aspect-square rounded-full"></p>
            <p className="text-grey-50 text-sm sm:text-base">{space}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;
