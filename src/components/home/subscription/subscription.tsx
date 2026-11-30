"use client";

import { useState } from "react";
import MoveRightIcon from "@/components/icons/move-right";
import TickIcon from "@/components/icons/tick";
import { Button } from "@/components/ui/button";
import { productCollection } from "@/data/product-collection";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";

export const subscriptionPolicy = [
  { label: "Pause anytime" },
  { label: "Monthly delivery, free over $75" },
  { label: "Personalized refills based on quiz" },
  { label: "Adjust formulas as you evolve" },
];

export default function Subscription() {
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const products = productCollection.slice(0, 2);
  const itemCount = products.reduce(
    (count, product) => count + (quantities[product.id] ?? 1),
    0,
  );
  const total = products.reduce(
    (sum, product) =>
      sum + Number(product.price) * (quantities[product.id] ?? 1),
    0,
  );

  function changeQuantity(productId: number, amount: number) {
    setQuantities((current) => ({
      ...current,
      [productId]: Math.max(1, (current[productId] ?? 1) + amount),
    }));
  }

  return (
    <section className="px-5 py-6 md:py-16.25 md:px-10.75 lg:flex lg:py-37.25 lg:px-25.5">
      <div className="w-1/2">
        <div>
          <span className="font-inter text-sm xl:text-base font-medium text-primary leading-[100%] tracking-[0.15em] uppercase">
            Subscription
          </span>
          <h1 className="font-cormorant pt-5.25 xl:pt-5 text-[36px] lg:text-[64px] lg:w-[75%] font-medium leading-[100%] tracking-normal">
            Wellness that <em>adapts</em> with you.
          </h1>
          <p className="font-inter text-[17px] xl:text-[22px] pt-5 md:pt-7 xl:pt-27.5 md:w-[60%] lg:w-[80%] font-normal leading-[170%] tracking-normal">
            Your body shifts. Your protocol should too. Pause, swap, or adjust
            your delivery in a single tap — and save 20% on every order.
          </p>
          <div className="pt-4 md:pt-10 flex flex-col gap-4 pb-8.25">
            {subscriptionPolicy.map((policy) => (
              <div
                key={policy.label}
                className="flex items-center gap-2.5 lg:gap-2.75"
              >
                <TickIcon />
                <span className="font-inter text-sm xl:text-lg font-normal leading-[170%] tracking-normal">
                  {policy.label}
                </span>
              </div>
            ))}
          </div>
          <Button
            variant="fill"
            type="button"
            className="font-inter text-base lg:text-lg font-medium leading-7 md:px-7 lg:px-9 text-center px-5 h-12.5 border-0! hover:border! focus-visible:border-0! shadow-[0px_2px_15px_0px_rgba(175,125,40,0.5)]"
          >
            <span className="flex gap-3 items-center">
              Manage Subscription
              <MoveRightIcon className="group-hover/button:-rotate-45 transition-normal duration-500" />
            </span>
          </Button>
        </div>
      </div>
      <div className="pt-9.25 md:pt-19.25 lg:min-h-144.75 lg:w-261">
        <div className="border border-white/70 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.05)] rounded-[25px] px-5 py-5.75">
          <div className="flex justify-between">
            <div>
              <span className="font-inter text-[11px] xl:text-[13px] font-medium leading-[100%] tracking-[0.15em] uppercase">
                Your next delivery
              </span>
              <h1 className="font-cormorant pt-2.5 text-2xl text-[34px] font-medium leading-[100%] tracking-normal">
                July 05, 2026
              </h1>
            </div>
            <div className="flex justify-center items-center">
              <Button
                type="button"
                aria-label="pause"
                className="group flex button-fill-hover font-inter items-center justify-center rounded-full px-5 md:px-6.75 md:py-1.5 text-xs button-fill-hover shop-now-button bg-background! border-primary text-primary hover:bg-background! hover:text-white! font-medium transition-colors sm:text-base backdrop-blur-sm"
              >
                <span className="relative z-10">Pause</span>
              </Button>
            </div>
          </div>
          <div className="pt-10 flex flex-col gap-2.5 lg:pt-11.5">
            {products.map((product) => {
              const quantity = quantities[product.id] ?? 1;
              return (
                <div
                  key={product.id}
                  className="flex items-center gap-3 rounded-[10px] border border-border p-2"
                >
                  <div className="relative w-12 h-14.5 lg:w-20.25 lg:h-25.25 shrink-0 overflow-hidden rounded-[5px]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1 lg:gap-2.75">
                    <span className="font-cormorant text-lg xl:text-[28px] font-medium leading-[100%] tracking-normal">
                      {product.name}
                    </span>
                    <span className="font-inter text-[11px] xl:text-lg leading-5 text-foreground/80">
                      {product.subtitle}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-col items-center gap-3 md:flex-row md:gap-15 md:text-center lg:flex-col lg:gap-3.75">
                    <div className="flex h-8 md:h-6 items-center rounded-full border border-border">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        disabled={quantity <= 1}
                        onClick={() => changeQuantity(product.id, -1)}
                        className="inline-flex size-8 cursor-pointer items-center justify-center disabled:opacity-40"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="min-w-5 text-center font-zain text-[11px] xl:text-[14.5px] font-bold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() => changeQuantity(product.id, 1)}
                        className="inline-flex size-8 cursor-pointer items-center justify-center"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="font-inter text-[13px] xl:text-[20px] font-medium flex self-end md:self-center lg:self-end mr-2">
                      ${(Number(product.price) * quantity).toFixed(0)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 border-t border-border pt-6">
            <div className="flex items-center justify-between">
              <span className="font-inter text-[11px] xl:text-sm uppercase tracking-[0.15em] text-foreground">
                {itemCount} {itemCount === 1 ? "item" : "items"} &bull; Monthly
              </span>
              <span className="font-inter text-[15px] xl:text-[24px] leading-none text-foreground">
                ${total.toFixed(0)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
