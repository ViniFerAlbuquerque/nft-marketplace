
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { NFT } from "../../mocks/fixtures/nfts";

type NFTCardProps = {
  nft: NFT;
};

export default function NFTCard({ nft }: NFTCardProps) {
  const [favorite, setFavorite] = useState(false);

  return (
    <article className="group relative min-w-0">

      <Link
        to="/nft/$nftId"
        params={{ nftId: nft.id }}
        aria-label={`Ver detalhes de ${nft.name}`}
        className="block"
      >
        {/* Imagem do NFT */}
        <div className="overflow-hidden rounded-[20px] bg-[#2b1b14] px-1 pb-5 pt-2 lg:rounded-[10px] lg:p-0">

          <img
            src={nft.image}
            alt={nft.name}
            loading="lazy"
            className="aspect-square w-full rounded-[16px] object-cover transition-transform duration-300 group-hover:scale-[1.035] lg:rounded-none"
          />

        </div>

        {/* Nome e preço */}
        <div className="px-2 pt-2 lg:px-0 lg:pt-3">

          <h3 className="truncate text-[13px] font-medium text-[#f4e9d9] transition-colors group-hover:text-[#d9904b] sm:text-sm">
            {nft.name}
          </h3>

          <p className="mt-0.5 text-[15px] font-bold tracking-wide text-[#d9904b] lg:mt-1 lg:text-[13px]">
            {nft.price} ETH
          </p>

        </div>
      </Link>

      {/* Favorito — somente Mobile */}
      <button
        type="button"
        aria-label={
          favorite
            ? `Remover ${nft.name} dos favoritos`
            : `Adicionar ${nft.name} aos favoritos`
        }
        aria-pressed={favorite}
        onClick={() => setFavorite((previous) => !previous)}
        className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#d9904b]/40 bg-[#261813]/95 text-[#d9904b] transition-colors hover:bg-[#493022] lg:hidden"
      >
        <Heart
          size={17}
          strokeWidth={1.5}
          fill={favorite ? "currentColor" : "none"}
        />
      </button>

    </article>
  );
}
