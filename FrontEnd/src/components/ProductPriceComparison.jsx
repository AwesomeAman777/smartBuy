/**
 * Retailer brand badge icons matching Amazon, Best Buy, Walmart, and Target.
 */

import  { useState, useMemo, useRef, useEffect } from 'react';
import CreamHeadphonesIllustration from './CreamHeadphonesIllustration';
import {
  Search,
  ChevronDown,
  ExternalLink,
  Clock,
  Star,
  Upload,
  X,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';

export default  function StoreLogo({ storeId }) {
  switch (storeId) {
    case 'amazon':
      return (
        <div
          className="w-7 h-7 rounded-[7px] bg-[#131921] flex flex-col items-center justify-center shrink-0 shadow-xs"
          aria-hidden="true"
        >
          <span className="text-white font-bold text-[13px] leading-none tracking-tighter">
            a
          </span>
          <svg
            viewBox="0 0 20 6"
            className="w-4 h-1.5 -mt-0.5 text-[#FF9900]"
            fill="none"
          >
            <path
              d="M2 1.5C6.5 4.8 13.5 4.8 18 1.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M16.2 1L18.3 1.4L17.4 3.3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case 'bestbuy':
      return (
        <div
          className="w-7 h-7 rounded-[7px] bg-[#0046BE] flex items-center justify-center shrink-0 shadow-xs"
          aria-hidden="true"
        >
          <span className="text-[#FFF200] font-extrabold text-[10px] tracking-tight leading-none">
            BB
          </span>
        </div>
      );
    case 'walmart':
      return (
        <div
          className="w-7 h-7 rounded-[7px] bg-[#0071DC] flex items-center justify-center shrink-0 shadow-xs"
          aria-hidden="true"
        >
          <span className="text-white font-bold text-[12px] tracking-tight leading-none">
            W
          </span>
        </div>
      );
    case 'target':
      return (
        <div
          className="w-7 h-7 rounded-[7px] bg-[#CC0000] flex items-center justify-center shrink-0 shadow-xs"
          aria-hidden="true"
        >
          <div className="w-3.5 h-3.5 rounded-full border-2 border-white flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
          </div>
        </div>
      );
    default:
      return null;
  }
}

/**
 * 5-star rating row with amber fill
 */
function StarRating({ rating, reviewCount }) {
  const fullStars = Math.floor(rating);
  return (
    <div className="flex items-center gap-1.5 mt-1.5">
      <div
        className="flex items-center gap-0.5"
        aria-label={`${rating} out of 5 stars`}
      >
        {[...Array(5)].map((_, idx) => (
          <Star
            key={idx}
            className={`w-3.5 h-3.5 ${
              idx < fullStars
                ? 'fill-[#F59E0B] text-[#F59E0B]'
                : 'fill-[#F59E0B]/70 text-[#F59E0B]'
            }`}
          />
        ))}
      </div>
      <span className="text-[12.5px] font-semibold text-[#1E1E1E]">
        {rating.toFixed(1)}
      </span>
      <span className="text-[12.5px] text-[#7A7A7A]">
        ({reviewCount.toLocaleString()})
      </span>
    </div>
  );
}

const INITIAL_OFFERS = [
  {
    id: 'amazon',
    storeName: 'Amazon',
    productTitle: 'QuietComfort Bluetooth Headphones — Cream',
    rating: 4.7,
    reviews: 6482,
    stockStatus: 'In stock',
    stockType: 'in_stock',
    deliveryText: 'Free delivery by tomorrow',
    originalPrice: 299.99,
    price: 249.99,
    shippingText: 'Free shipping',
    isBestPrice: true,
    dealUrl: 'https://www.amazon.com',
  },
  {
    id: 'bestbuy',
    storeName: 'Best Buy',
    productTitle: 'QuietComfort Bluetooth Headphones — Cream',
    rating: 4.6,
    reviews: 3109,
    stockStatus: 'In stock',
    stockType: 'in_stock',
    deliveryText: 'Pickup available today',
    originalPrice: 299.99,
    price: 259.99,
    shippingText: 'Free shipping',
    isBestPrice: false,
    dealUrl: 'https://www.bestbuy.com',
  },
  {
    id: 'walmart',
    storeName: 'Walmart',
    productTitle: 'QuietComfort Bluetooth Headphones — Cream',
    rating: 4.5,
    reviews: 1247,
    stockStatus: 'Only 3 left',
    stockType: 'low_stock',
    deliveryText: 'Free delivery in 2 days',
    originalPrice: null,
    price: 279.0,
    shippingText: 'Free shipping',
    isBestPrice: false,
    dealUrl: 'https://www.walmart.com',
  },
  {
    id: 'target',
    storeName: 'Target',
    productTitle: 'QuietComfort Bluetooth Headphones — Cream',
    rating: 4.6,
    reviews: 894,
    stockStatus: 'In stock',
    stockType: 'in_stock',
    deliveryText: 'Free 2-day shipping',
    originalPrice: 299.99,
    price: 284.99,
    shippingText: 'Free shipping',
    isBestPrice: false,
    dealUrl: 'https://www.target.com',
  },
];

const SAMPLE_PRODUCTS = [
  {
    name: 'QuietComfort Wireless Headphones',
    match: '98% match',
    specs: 'Over-ear · Wireless · Active noise cancelling · Cream',
    customImage: null,
  },
  {
    name: 'Studio Pro ANC Wireless Over-Ear',
    match: '94% match',
    specs: 'Over-ear · Spatial Audio · Lossless USB-C · Sandstone',
    customImage: null,
  },
];



export  function ProductPriceComparison() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('lowest');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState(null);
  const [activeProduct, setActiveProduct] = useState(SAMPLE_PRODUCTS[0]);
  const [toastMessage, setToastMessage] = useState(null);

  const fileInputRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (uploadedPreviewUrl) {
        URL.revokeObjectURL(uploadedPreviewUrl);
      }
    };
  }, [uploadedPreviewUrl]);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  };

  const filteredAndSortedOffers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = INITIAL_OFFERS.filter(
      (offer) =>
        offer.storeName.toLowerCase().includes(query) ||
        offer.productTitle.toLowerCase().includes(query) ||
        offer.deliveryText.toLowerCase().includes(query)
    );

    return [...filtered].sort((a, b) => {
      if (sortBy === 'lowest') return a.price - b.price;
      if (sortBy === 'highest') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [searchQuery, sortBy]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setUploadedPreviewUrl(objectUrl);
    setActiveProduct({
      name: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
      match: '99% match',
      specs: 'Visual match verified · Across 4 verified retailers',
      customImage: objectUrl,
    });
    setIsUploadModalOpen(false);
    showToast(`Updated visual match using "${file.name}"`);
  };

  const handleSelectPreset = (preset) => {
    setUploadedPreviewUrl(null);
    setActiveProduct(preset);
    setIsUploadModalOpen(false);
    showToast(`Switched comparison to ${preset.name}`);
  };

  const handleViewDeal = (offer) => {
    showToast(
      `Opening ${offer.storeName} deal ($${offer.price.toFixed(2)}) in a new tab`
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171717] font-sans antialiased selection:bg-[#D95D39]/15 selection:text-[#D95D39]">
      {/* Main Centered Container */}
      <div className="max-w-285 mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 lg:py-12">
        {/* Top Header Bar */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7 sm:mb-8">
          <div>
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#D95D39] mb-1.5">
              YOUR COMPARISON
            </p>
            <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#141414] leading-tight">
              We found {filteredAndSortedOffers.length} great{' '}
              {filteredAndSortedOffers.length === 1 ? 'match' : 'matches'}
            </h1>
            <p className="text-[13.5px] text-[#737373] mt-1">
              Prices checked just now across verified retailers
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-[220px]">
              <Search
                className="w-4 h-4 text-[#8E8E8E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stores"
                aria-label="Search stores"
                className="w-full h-[40px] pl-9 pr-8 bg-white border border-[#E5E3DD] rounded-[11px] text-[13.5px] text-[#171717] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#C5C1B8] focus:ring-2 focus:ring-[#171717]/5 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E8E8E] hover:text-[#171717] p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative sm:w-[168px]">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort offers"
                className="w-full h-[40px] appearance-none pl-3.5 pr-9 bg-white border border-[#E5E3DD] rounded-[11px] text-[13.5px] font-medium text-[#171717] focus:outline-none focus:border-[#C5C1B8] focus:ring-2 focus:ring-[#171717]/5 cursor-pointer transition-all"
              >
                <option value="lowest">Lowest price</option>
                <option value="highest">Highest price</option>
                <option value="rating">Highest rating</option>
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#6B6B6B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </header>

        {/* Main Content Grid: Left Product Summary + Right Retailer List */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Matched Product Card (4 cols on desktop) */}
          <aside className="lg:col-span-4 bg-white border border-[#EBE9E4] rounded-[20px] p-4 sm:p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] lg:sticky lg:top-6">
            {/* Hero Product Image Frame */}
            <div className="w-full aspect-square rounded-[14px] overflow-hidden bg-[#EFE8DF] relative">
              {uploadedPreviewUrl ? (
                <img
                  src={uploadedPreviewUrl}
                  alt={activeProduct.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <CreamHeadphonesIllustration className="w-full h-full object-cover" />
              )}
            </div>

            {/* Product Match Info */}
            <div className="mt-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11.5px] font-medium text-[#8C8C8C]">
                    Matched product
                  </p>
                  <h2 className="text-[17px] font-bold text-[#141414] leading-[1.28] mt-0.5">
                    {activeProduct.name}
                  </h2>
                </div>

                {/* Match Score Pill */}
                <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-[8px] bg-[#E8F4EE] text-[#1F7A54] text-[11.5px] font-semibold leading-[1.2] text-center">
                  {activeProduct.match}
                </span>
              </div>

              {/* Product Specifications */}
              <p className="text-[12.5px] text-[#7D7D7D] leading-[1.55] mt-3">
                {activeProduct.specs}
              </p>

              {/* Try Another Image Button */}
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(true)}
                className="w-full mt-4 h-[40px] rounded-[11px] border border-[#E2DFD9] bg-white hover:bg-[#F8F7F4] active:scale-[0.99] text-[13px] font-semibold text-[#171717] transition-all cursor-pointer"
              >
                Try another image
              </button>
            </div>
          </aside>

          {/* Right Column: Retailer Price Cards Stack (8 cols on desktop) */}
          <section
            aria-label="Retailer price offers"
            className="lg:col-span-8 flex flex-col gap-4"
          >
            {filteredAndSortedOffers.length === 0 ? (
              <div className="bg-white border border-[#EBE9E4] rounded-[20px] p-10 text-center">
                <p className="text-[15px] font-semibold text-[#171717]">
                  No stores match "{searchQuery}"
                </p>
                <p className="text-[13px] text-[#737373] mt-1">
                  Try clearing your search filter to see all 4 verified
                  retailers.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-4 px-4 py-2 rounded-[10px] bg-[#181818] text-white text-[13px] font-medium hover:bg-[#2E2E2E] transition-colors"
                >
                  Reset search
                </button>
              </div>
            ) : (
              filteredAndSortedOffers.map((offer) => (
                <article
                  key={offer.id}
                  className={`relative overflow-hidden bg-white rounded-[20px] p-4 sm:p-5 transition-all ${
                    offer.isBestPrice
                      ? 'border border-[#E7DDD6] shadow-[0_4px_16px_rgba(217,93,57,0.05)]'
                      : 'border border-[#EBE9E4] shadow-[0_2px_8px_rgba(0,0,0,0.015)] hover:border-[#DCD9D0]'
                  }`}
                >
                  {/* Top-Right BEST PRICE Corner Badge */}
                  {offer.isBestPrice && (
                    <div className="absolute top-0 right-0 bg-[#D95D39] text-white text-[10px] font-bold tracking-[0.06em] uppercase px-3 py-1 rounded-bl-[10px] leading-none">
                      BEST PRICE
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
                    {/* Left Group: Product Thumbnail + Store & Listing Details */}
                    <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                      {/* Square Product Thumbnail */}
                      <div className="w-18.5 h-18.5 sm:w-21 sm:h-21 rounded-xl overflow-hidden bg-[#EFE8DF] shrink-0 border border-[#F0ECE4]">
                        {uploadedPreviewUrl ? (
                          <img
                            src={uploadedPreviewUrl}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <CreamHeadphonesIllustration className="w-full h-full object-cover" />
                        )}
                      </div>

                      {/* Retailer Metadata */}
                      <div className="min-w-0 flex-1">
                        {/* Store Icon & Name */}
                        <div className="flex items-center gap-2">
                          <StoreLogo storeId={offer.id} />
                          <span className="text-[14.5px] font-bold text-[#141414]">
                            {offer.storeName}
                          </span>
                        </div>

                        {/* Listing Title */}
                        <h3 className="text-[13.5px] font-medium text-[#2E2E2E] mt-1.5 truncate">
                          {offer.productTitle}
                        </h3>

                        {/* Rating Stars */}
                        <StarRating
                          rating={offer.rating}
                          reviewCount={offer.reviews}
                        />

                        {/* Stock & Delivery Info */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-[12px]">
                          <span
                            className={`inline-flex items-center gap-1.5 font-medium ${
                              offer.stockType === 'low_stock'
                                ? 'text-[#C86D1F]'
                                : 'text-[#228B5B]'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                offer.stockType === 'low_stock'
                                  ? 'bg-[#D97706]'
                                  : 'bg-[#228B5B]'
                              }`}
                            />
                            {offer.stockStatus}
                          </span>

                          <span className="inline-flex items-center gap-1 text-[#737373]">
                            <Clock className="w-3.5 h-3.5 text-[#8E8E8E]" />
                            {offer.deliveryText}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Group: Pricing & View Deal CTA */}
                    <div
                      className={`flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 border-[#F2F0EB] pt-3 sm:pt-0 shrink-0 ${
                        offer.isBestPrice ? 'sm:pt-2' : ''
                      }`}
                    >
                      <div className="sm:text-right">
                        {offer.originalPrice && (
                          <p className="text-[12px] text-[#9A9A9A] line-through leading-none mb-0.5">
                            ${offer.originalPrice.toFixed(2)}
                          </p>
                        )}
                        <p className="text-[22px] sm:text-[24px] font-extrabold tracking-[-0.02em] text-[#141414] leading-tight">
                          ${offer.price.toFixed(2)}
                        </p>
                        <p className="text-[11.5px] text-[#7D7D7D] mt-0.5">
                          {offer.shippingText}
                        </p>
                      </div>

                      <a
                        href={offer.dealUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.preventDefault();
                          handleViewDeal(offer);
                        }}
                        className="sm:mt-2.5 inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-[10px] bg-[#181818] hover:bg-[#2D2D2D] active:scale-[0.98] text-white text-[12.5px] font-semibold transition-all"
                      >
                        <span>View deal</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                      </a>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>
        </main>
      </div>

      {/* Interactive "Try another image" Modal */}
      {isUploadModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setIsUploadModalOpen(false)}
        >
          <div
            className="bg-white border border-[#E5E3DD] rounded-[20px] max-w-md w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D95D39]" />
                <h3 className="text-[16px] font-bold text-[#141414]">
                  Match a different product image
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="p-1 rounded-lg text-[#737373] hover:text-[#141414] hover:bg-[#F4F3EF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#DCD9D0] hover:border-[#D95D39] bg-[#FAF9F6] rounded-[14px] p-6 text-center cursor-pointer transition-colors"
            >
              <Upload className="w-7 h-7 text-[#D95D39] mx-auto mb-2" />
              <p className="text-[13.5px] font-semibold text-[#171717]">
                Click to upload a product photo
              </p>
              <p className="text-[12px] text-[#7A7A7A] mt-1">
                Supports PNG, JPG, or WebP up to 10MB
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <div className="mt-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#8C8C8C] mb-2.5">
                Or choose a sample match
              </p>
              <div className="space-y-2">
                {SAMPLE_PRODUCTS.map((sample) => (
                  <button
                    key={sample.name}
                    type="button"
                    onClick={() => handleSelectPreset(sample)}
                    className="w-full flex items-center justify-between p-2.5 rounded-[12px] border border-[#EBE9E4] hover:border-[#D95D39]/50 hover:bg-[#FAF9F6] text-left transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-[#EFE8DF] flex items-center justify-center">
                        <ImageIcon className="w-4 h-4 text-[#7D7063]" />
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-[#171717]">
                          {sample.name}
                        </p>
                        <p className="text-[11.5px] text-[#7A7A7A]">
                          {sample.match}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#181818] text-white text-[13px] font-medium px-4 py-3 rounded-[12px] shadow-lg"
        >
          <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}