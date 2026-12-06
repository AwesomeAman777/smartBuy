import  { useState } from 'react';
import {
  
  CreditCard,
  ShieldCheck,
  MapPin,
  Calendar,
  Sparkles,
  TrendingDown,
  Clock,
  Store,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Percent,
  Truck,
  Award,
  ChevronDown,
  Info,
} from 'lucide-react';

import AdvisorComponent from './AdvisorComponent';


/**
 * Helper to style Credit Score tier badge purely for UI presentation
 */
function getCreditTierBadge(score) {
  const numericScore = Number(score) || 750;
  if (numericScore >= 780) {
    return {
      label: 'Excellent • Prime Offers',
      classes: 'bg-[#E8F4EE] text-[#1F7A54]',
    };
  }
  if (numericScore >= 700) {
    return {
      label: 'Good • No-Cost EMI Eligible',
      classes: 'bg-[#FEF3C7] text-[#B45309]',
    };
  }
  return {
    label: 'Fair • Standard Card Perks',
    classes: 'bg-[#F3F2EE] text-[#5C5C5C]',
  };
}

const PRICE_TIMELINE_POINTS = [
  {
    label: 'Today',
    date: 'Dec 5',
    price: '$249.99',
    status: 'Current',
    heightClass: 'h-16',
    isOptimal: false,
  },
  {
    label: 'Next Week',
    date: 'Dec 10',
    price: '$239.00',
    status: 'Mild Drop',
    heightClass: 'h-12',
    isOptimal: false,
  },
  {
    label: 'Best Window',
    date: 'Dec 14 – 18',
    price: '$209.99',
    status: 'Lowest + 10% Card',
    heightClass: 'h-7',
    isOptimal: true,
  },
  {
    label: 'Late Dec',
    date: 'Dec 26',
    price: '$259.99',
    status: 'Post-Sale',
    heightClass: 'h-20',
    isOptimal: false,
  },
];

const ALTERNATIVE_OPTIONS = [
  {
    id: 'bestbuy',
    storeName: 'Best Buy Flagship Store',
    channelType: 'In-Store Pickup • 2.4 km away',
    bestWindow: 'Dec 15 – Dec 17',
    predictedPrice: '$218.50',
    perkSummary: '5% Cashback + Instant Store Demo',
    badgeText: 'FASTEST PICKUP',
  },
  {
    id: 'croma',
    storeName: 'Croma Digital Hub',
    channelType: 'Online & Local Express • 3.8 km away',
    bestWindow: 'Dec 16 – Dec 19',
    predictedPrice: '$222.00',
    perkSummary: 'Zero-Down 6M EMI + Exchange Bonus',
    badgeText: 'BEST EMI PLAN',
  },
];

export default function MainAdvisorComponent() {
  // Pure UI form states (no prediction business logic)
  const [cardType, setCardType] = useState('credit');
  const [cardNetwork, setCardNetwork] = useState('Visa Signature / Infinite');
  const [issuingBank, setIssuingBank] = useState('HDFC / Chase Sapphire');
  const [creditScore, setCreditScore] = useState(785);
  const [streetAddress, setStreetAddress] = useState('420 Koregaon Park, Lane 5');
  const [cityName, setCityName] = useState('Pune, MH');
  const [pincode, setPincode] = useState('411001');
  const [preferredDate, setPreferredDate] = useState('2026-12-16');
  const [uiStatusMessage, setUiStatusMessage] = useState(null);

  const creditTier = getCreditTierBadge(creditScore);

  const handlePredictSubmit = (e) => {
    e.preventDefault();
    setUiStatusMessage('Prediction preview refreshed with your latest card & location preferences.');
  };

  return (
    
    <div className="min-h-screen bg-[#FAF9F6] text-[#171717] font-sans antialiased selection:bg-[#D95D39]/15 selection:text-[#D95D39]">
      {/* Centered Main Container */}
      <div className="max-w-290 mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 lg:py-12">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#D95D39] mb-1.5">
              SMART PURCHASE TIMING &amp; STORE ADVISOR
            </p>
            <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#141414] leading-tight">
              Predict the best time &amp; place to buy
            </h1>
            <p className="text-[13.5px] text-[#737373] mt-1">
              Tailored around your card benefits, credit profile, delivery neighborhood, and target date
            </p>
          </div>

          {/* Tracked Product Pill */}
          <div className="inline-flex items-center gap-3 bg-white border border-[#EBE9E4] rounded-[14px] px-3.5 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.02)] self-start md:self-auto">
            <div className="w-10 h-10 rounded-[10px] overflow-hidden bg-[#EFE8DF] shrink-0 border border-[#F0ECE4]">
              <AdvisorComponent className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#8C8C8C]">Target item</p>
              <p className="text-[13px] font-bold text-[#141414] truncate">
                QuietComfort Wireless Headphones
              </p>
            </div>
          </div>
        </header>

        {/* Main 12-Column Responsive Layout */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* LEFT COLUMN (5 Cols): User Input Form Card */}
          <section
            aria-label="Purchase preference inputs"
            className="lg:col-span-5 bg-white border border-[#EBE9E4] rounded-[20px] p-5 sm:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#F2F0EB]">
              <div>
                <h2 className="text-[17px] font-bold text-[#141414]">
                  Your Payment &amp; Delivery Profile
                </h2>
                <p className="text-[12.5px] text-[#7A7A7A] mt-0.5">
                  Enter your details to preview optimal buying windows
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F7A54] bg-[#E8F4EE] px-2.5 py-1 rounded-[8px]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Private
              </span>
            </div>

            <form onSubmit={handlePredictSubmit} className="space-y-5">
              {/* 1. Payment Card Type Segmented Selector */}
              <div>
                <label className="block text-[12.5px] font-semibold text-[#171717] mb-2">
                  Payment Card Type
                </label>
                <div className="grid grid-cols-3 gap-2 p-1 bg-[#FAF9F6] border border-[#E5E3DD] rounded-[12px]">
                  {[
                    { id: 'credit', label: 'Credit Card' },
                    { id: 'debit', label: 'Debit Card' },
                    { id: 'emi', label: 'EMI / BNPL' },
                  ].map((option) => {
                    const isActive = cardType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setCardType(option.id)}
                        className={`py-2 px-2.5 rounded-[9px] text-[12.5px] font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-white text-[#141414] shadow-xs border border-[#E5E3DD]'
                            : 'text-[#6E6E6E] hover:text-[#171717]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Card Network & Issuing Bank */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="card-network"
                    className="block text-[12.5px] font-semibold text-[#171717] mb-1.5"
                  >
                    Card Network
                  </label>
                  <div className="relative">
                    <CreditCard className="w-4 h-4 text-[#8E8E8E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="card-network"
                      value={cardNetwork}
                      onChange={(e) => setCardNetwork(e.target.value)}
                      className="w-full h-[40px] appearance-none pl-9 pr-8 bg-white border border-[#E5E3DD] rounded-[11px] text-[13px] font-medium text-[#171717] focus:outline-none focus:border-[#C5C1B8] focus:ring-2 focus:ring-[#171717]/5 cursor-pointer"
                    >
                      <option value="Visa Signature / Infinite">Visa</option>
                      <option value="Mastercard World">Mastercard</option>
                      <option value="RuPay Select">RuPay</option>
                      <option value="American Express">Amex</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#6B6B6B] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="issuing-bank"
                    className="block text-[12.5px] font-semibold text-[#171717] mb-1.5"
                  >
                    Issuing Bank
                  </label>
                  <div className="relative">
                    <select
                      id="issuing-bank"
                      value={issuingBank}
                      onChange={(e) => setIssuingBank(e.target.value)}
                      className="w-full h-[40px] appearance-none pl-3.5 pr-8 bg-white border border-[#E5E3DD] rounded-[11px] text-[13px] font-medium text-[#171717] focus:outline-none focus:border-[#C5C1B8] focus:ring-2 focus:ring-[#171717]/5 cursor-pointer"
                    >
                      <option value="HDFC / Chase Sapphire">HDFC Bank</option>
                      <option value="ICICI Coral / Sapphiro">ICICI Bank</option>
                      <option value="SBI Cashback / Prime">SBI Card</option>
                      <option value="Axis Magnus / Flipkart">Axis Bank</option>
                      <option value="Amex Membership Rewards">Amex Bank</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#6B6B6B] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* 3. Credit Score Input & Slider */}
              <div className="p-3.5 rounded-[14px] bg-[#FAF9F6] border border-[#EBE9E4]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="credit-score-input"
                    className="text-[12.5px] font-semibold text-[#171717]"
                  >
                    Credit Score (300 – 900)
                  </label>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-[7px] ${creditTier.classes}`}
                  >
                    {creditTier.label}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    id="credit-score-slider"
                    type="range"
                    min="300"
                    max="900"
                    step="5"
                    value={creditScore}
                    onChange={(e) => setCreditScore(Number(e.target.value))}
                    aria-label="Credit score slider"
                    className="flex-1 accent-[#D95D39] cursor-pointer h-1.5 bg-[#E5E3DD] rounded-lg"
                  />
                  <input
                    id="credit-score-input"
                    type="number"
                    min="300"
                    max="900"
                    value={creditScore}
                    onChange={(e) => setCreditScore(e.target.value)}
                    className="w-[74px] h-[36px] px-2.5 text-center bg-white border border-[#E5E3DD] rounded-[9px] text-[13.5px] font-bold text-[#141414] focus:outline-none focus:border-[#D95D39]"
                  />
                </div>

                <div className="flex justify-between text-[11px] text-[#8C8C8C] mt-1.5">
                  <span>300 (Fair)</span>
                  <span>650 (Good)</span>
                  <span>900 (Excellent)</span>
                </div>
              </div>

              {/* 4. User Address / Location */}
              <div className="space-y-3">
                <label
                  htmlFor="street-address"
                  className="block text-[12.5px] font-semibold text-[#171717]"
                >
                  Delivery Address / Store Proximity
                </label>

                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#8E8E8E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="street-address"
                    type="text"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="Street address or locality"
                    className="w-full h-[40px] pl-9 pr-3.5 bg-white border border-[#E5E3DD] rounded-[11px] text-[13px] text-[#171717] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#C5C1B8] focus:ring-2 focus:ring-[#171717]/5"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={cityName}
                    onChange={(e) => setCityName(e.target.value)}
                    placeholder="City & State"
                    aria-label="City and State"
                    className="w-full h-[40px] px-3.5 bg-white border border-[#E5E3DD] rounded-[11px] text-[13px] text-[#171717] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#C5C1B8] focus:ring-2 focus:ring-[#171717]/5"
                  />
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Pincode / ZIP"
                    aria-label="Pincode or ZIP code"
                    className="w-full h-[40px] px-3.5 bg-white border border-[#E5E3DD] rounded-[11px] text-[13px] text-[#171717] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#C5C1B8] focus:ring-2 focus:ring-[#171717]/5"
                  />
                </div>
              </div>

              {/* 5. Preferred Purchase / Delivery Date */}
              <div>
                <label
                  htmlFor="preferred-date"
                  className="block text-[12.5px] font-semibold text-[#171717] mb-1.5"
                >
                  Preferred Purchase / Delivery Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#8E8E8E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="preferred-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full h-[40px] pl-9 pr-3.5 bg-white border border-[#E5E3DD] rounded-[11px] text-[13px] font-medium text-[#171717] focus:outline-none focus:border-[#C5C1B8] focus:ring-2 focus:ring-[#171717]/5"
                  />
                </div>
              </div>

              {/* Primary Submit Button */}
              <button
                type="submit"
                className="w-full h-[44px] rounded-[12px] bg-[#181818] hover:bg-[#2B2B2B] active:scale-[0.99] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#D95D39]" />
                <span>Predict Best Time &amp; Store</span>
              </button>

              {uiStatusMessage && (
                <div className="flex items-center gap-2 text-[12px] text-[#1F7A54] bg-[#E8F4EE] px-3 py-2 rounded-[10px]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{uiStatusMessage}</span>
                </div>
              )}
            </form>
          </section>

          {/* RIGHT COLUMN (7 Cols): Prediction Results Showcase UI */}
          <section
            aria-label="Predicted optimal buying window and store"
            className="lg:col-span-7 flex flex-col gap-5"
          >
            {/* Card 1: Hero Optimal Buying Window Banner */}
            <div className="relative overflow-hidden bg-white border border-[#E7DDD6] rounded-[20px] p-5 sm:p-6 shadow-[0_4px_18px_rgba(217,93,57,0.06)]">
              {/* Top-Right Terracotta Corner Ribbon */}
              <div className="absolute top-0 right-0 bg-[#D95D39] text-white text-[10px] font-bold tracking-[0.06em] uppercase px-3.5 py-1 rounded-bl-[10px] leading-none">
                OPTIMAL BUY WINDOW
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#D95D39]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Recommended Purchase Timing</span>
                  </div>
                  <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.02em] text-[#141414] mt-1">
                    Dec 14 – Dec 18, 2026
                  </h2>
                  <p className="text-[13px] text-[#5C5C5C] mt-1">
                    Year-End Festive Bank Sale • Aligns within 2 days of your target date
                  </p>
                </div>

                {/* Expected Savings Callout Pill */}
                <div className="bg-[#FAF9F6] border border-[#EBE9E4] rounded-[14px] px-4 py-3 sm:text-right shrink-0">
                  <p className="text-[11px] font-medium text-[#7A7A7A]">
                    Projected Total Savings
                  </p>
                  <p className="text-[22px] font-extrabold text-[#1F7A54] leading-tight mt-0.5">
                    Save $40.00
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F7A54]">
                    <TrendingDown className="w-3.5 h-3.5" />
                    16% lower than today
                  </span>
                </div>
              </div>

              {/* Benefit Chips Row */}
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-[#F2F0EB]">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium bg-[#E8F4EE] text-[#1F7A54] px-2.5 py-1 rounded-[8px]">
                  <Percent className="w-3.5 h-3.5" />
                  10% Instant {cardNetwork.split(' ')[0]} Discount
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium bg-[#FAF9F6] border border-[#E5E3DD] text-[#2E2E2E] px-2.5 py-1 rounded-[8px]">
                  <Award className="w-3.5 h-3.5 text-[#D95D39]" />
                  {creditScore} Score: 0% APR 6-Mo EMI
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium bg-[#FAF9F6] border border-[#E5E3DD] text-[#2E2E2E] px-2.5 py-1 rounded-[8px]">
                  <Truck className="w-3.5 h-3.5 text-[#5C5C5C]" />
                  Same-Day Hub in {pincode || '411001'}
                </span>
              </div>
            </div>

            {/* Card 2: Top Recommended Store / E-Commerce Website */}
            <div className="relative overflow-hidden bg-white border border-[#EBE9E4] rounded-[20px] p-5 sm:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#8C8C8C]">
                  #1 RECOMMENDED STORE FOR YOUR PROFILE
                </span>
                <span className="text-[11.5px] font-semibold text-[#1F7A54] bg-[#E8F4EE] px-2.5 py-0.5 rounded-[7px]">
                  97% Match Confidence
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[16px] font-bold text-[#141414]">
                        Amazon.in • Fulfilled Express Hub
                      </h3>
                      <span className="text-[11px] font-semibold text-[#D95D39] bg-[#D95D39]/10 px-2 py-0.5 rounded-[6px]">
                        Best Card Offer
                      </span>
                    </div>
                    <p className="text-[13px] text-[#5C5C5C] mt-1">
                      Discounts stacked: <strong className="text-[#171717]">$25.00</strong> sale drop +{' '}
                      <strong className="text-[#171717]">$15.00</strong> {issuingBank.split('/')[0].trim()} instant card rebate
                    </p>
                    <p className="text-[12px] text-[#737373] mt-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#8E8E8E]" />
                      Dispatches from Nearest Fulfillment Center to{' '}
                      <span className="font-medium text-[#171717]">
                        {cityName || 'Pune'} ({pincode || '411001'})
                      </span>
                    </p>
                  </div>
                </div>

                {/* Predicted Checkout Price & Action */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 border-[#F2F0EB] pt-3 sm:pt-0 shrink-0">
                  <div className="sm:text-right">
                    <p className="text-[12px] text-[#9A9A9A] line-through leading-none">
                      $249.99
                    </p>
                    <p className="text-[24px] font-extrabold tracking-[-0.02em] text-[#141414] leading-tight mt-0.5">
                      $209.99
                    </p>
                    <p className="text-[11px] text-[#1F7A54] font-medium">
                      Effective net price
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setUiStatusMessage('Price drop reminder armed for Dec 14 on Amazon.')
                    }
                    className="sm:mt-2.5 inline-flex items-center gap-1.5 h-[36px] px-4 rounded-[10px] bg-[#181818] hover:bg-[#2D2D2D] text-white text-[12.5px] font-semibold transition-all cursor-pointer"
                  >
                    <span>Set Drop Alert</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                  </button>
                </div>
              </div>
            </div>

            {/* Card 3: Price Forecast & Optimal Window Timeline */}
            <div className="bg-white border border-[#EBE9E4] rounded-[20px] p-5 sm:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <h3 className="text-[15px] font-bold text-[#141414]">
                    30-Day Price &amp; Card Offer Forecast
                  </h3>
                  <p className="text-[12px] text-[#7A7A7A]">
                    Visualizing expected net price drops across upcoming retail events
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11.5px] text-[#737373]">
                  <Info className="w-3.5 h-3.5 text-[#8E8E8E]" />
                  UI Preview Forecast
                </span>
              </div>

              {/* Visual Bar Timeline */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end pt-2">
                {PRICE_TIMELINE_POINTS.map((point) => (
                  <div
                    key={point.label}
                    className={`rounded-[14px] p-3 border transition-all ${
                      point.isOptimal
                        ? 'bg-[#FFF9F7] border-[#D95D39] shadow-[0_2px_10px_rgba(217,93,57,0.08)]'
                        : 'bg-[#FAF9F6] border-[#EBE9E4]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-[10.5px] font-bold uppercase tracking-wider ${
                          point.isOptimal ? 'text-[#D95D39]' : 'text-[#8C8C8C]'
                        }`}
                      >
                        {point.label}
                      </span>
                      {point.isOptimal && (
                        <span className="w-2 h-2 rounded-full bg-[#D95D39]" />
                      )}
                    </div>

                    {/* Visual Price Bar */}
                    <div className="h-22 flex items-end mb-2.5">
                      <div
                        className={`w-full rounded-[8px] transition-all ${point.heightClass} ${
                          point.isOptimal
                            ? 'bg-[#D95D39]'
                            : 'bg-[#DCD8CE]'
                        }`}
                      />
                    </div>

                    <p className="text-[15px] font-extrabold text-[#141414]">
                      {point.price}
                    </p>
                    <p className="text-[11.5px] font-medium text-[#5C5C5C] mt-0.5">
                      {point.date}
                    </p>
                    <p
                      className={`text-[11px] mt-1 font-semibold ${
                        point.isOptimal ? 'text-[#1F7A54]' : 'text-[#8C8C8C]'
                      }`}
                    >
                      {point.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 4: Alternative Store & Local Pickup Options */}
            <div className="bg-white border border-[#EBE9E4] rounded-[20px] p-5 sm:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2">
                  <Store className="w-4 h-4 text-[#D95D39]" />
                  <h3 className="text-[15px] font-bold text-[#141414]">
                    Alternative Stores Near {cityName || 'Your Location'}
                  </h3>
                </div>
                <span className="text-[12px] text-[#7A7A7A]">2 backups</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ALTERNATIVE_OPTIONS.map((alt) => (
                  <div
                    key={alt.id}
                    className="p-4 rounded-[15px] bg-[#FAF9F6] border border-[#EBE9E4] hover:border-[#DCD8CE] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-bold text-[#141414] truncate">
                              {alt.storeName}
                            </p>
                            <p className="text-[11px] text-[#737373] truncate">
                              {alt.channelType}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="inline-block text-[10px] font-bold tracking-[0.05em] uppercase px-2 py-0.5 rounded-[6px] bg-white border border-[#E5E3DD] text-[#5C5C5C] mb-2">
                        {alt.badgeText}
                      </div>

                      <p className="text-[12px] text-[#4A4A4A]">
                        Best window: <strong className="text-[#141414]">{alt.bestWindow}</strong>
                      </p>
                      <p className="text-[11.5px] text-[#1F7A54] font-medium mt-0.5">
                        {alt.perkSummary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#EBE9E4]">
                      <div>
                        <span className="text-[11px] text-[#8C8C8C] block">
                          Est. net price
                        </span>
                        <span className="text-[17px] font-extrabold text-[#141414]">
                          {alt.predictedPrice}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setUiStatusMessage(`Selected ${alt.storeName} route preview.`)
                        }
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#141414] hover:text-[#D95D39] transition-colors cursor-pointer"
                      >
                        <span>View route</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}