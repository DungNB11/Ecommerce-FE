import { useState } from "react";

type TabKey = "description" | "reviews";

export const DescriptionBox = () => {
  const [tab, setTab] = useState<TabKey>("description");

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-8 md:px-0">
      <div className="flex gap-0">
        <button
          type="button"
          onClick={() => setTab("description")}
          className={`border-b-2 px-4 py-3 text-sm font-medium md:px-6 ${
            tab === "description"
              ? "border-neutral-800 text-neutral-900 !font-bold"
              : "border-transparent text-neutral-500 hover:text-neutral-800"
          }`}
        >
          Description
        </button>
        <button
          type="button"
          onClick={() => setTab("reviews")}
          className={`border-b-2 px-4 py-3 text-sm font-medium md:px-6 ${
            tab === "reviews"
              ? "border-neutral-800 text-neutral-900 !font-bold"
              : "border-transparent text-neutral-500 hover:text-neutral-800"
          }`}
        >
          Reviews (122)
        </button>
      </div>

      <div className="border border-neutral-200 bg-white p-6 md:p-8">
        {tab === "description" ? (
          <div className="space-y-4 text-sm leading-6 text-neutral-700">
            <p>
              An e-commerce website is an online platform that facilitates the
              buying and selling of products or services over the internet. It
              serves as a virtual marketplace where businesses and individuals
              can showcase their products, interact with customers, and conduct
              transactions without the need for a physical presence.
            </p>
            <p>
              E-commerce websites typically display products or services along
              with detailed descriptions, images, prices, and any available
              variations (e.g., sizes, colors). Each product usually has its own
              dedicated page with relevant information.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm leading-6 text-neutral-700">
            <p>No reviews yet. Be the first to review this product.</p>
          </div>
        )}
      </div>
    </section>
  );
};
