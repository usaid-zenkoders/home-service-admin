import Image from "next/image";
import React from "react";
import kitchen from "@/public/assets/icons/kitchen.png";

type RenderAvatarsProps = {
  urls: string[];
};

const RenderAvatars = ({ urls }: RenderAvatarsProps) => {
  if (!urls?.length) return "-";

  const visible = urls.slice(0, 3);
  const remaining = urls.length - 3;

  return (
    <div className="flex items-center">
      <div className="flex">
        {visible.map((url, index) => (
          <div key={index} className={`relative ${index !== 0 ? "-ml-3" : ""}`}>
            <Image
              src={url} // replace with url if dynamic
              alt="Item"
              width={32}
              height={32}
              className="rounded-full border-3 border-white object-cover"
            />
          </div>
        ))}
      </div>

      {remaining > 0 && (
        <span className="ml-2 text-sm font-medium">+{remaining}</span>
      )}
    </div>
  );
};

export default RenderAvatars;
