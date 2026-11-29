"use client";

import { motion } from "framer-motion";

// အပြင်ဘောင် စတင်ပေါ်လာပြီးနောက် စာသားများကို တစ်ကြောင်းပြီးတစ်ကြောင်း ၀.၁၅ စက္ကန့်စီ ခြား၍ ဖော်ပြပေးမည့် logic
const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.15, // စာသားတစ်ခုနှင့်တစ်ခု ကြား ခြားပေးမည့် အချိန်
      delayChildren: 0.2,
    },
  },
};

// စာကြောင်းတစ်ကြောင်းချင်းစီ အောက်မှ အပေါ်သို့ ညင်သာစွာ ကြွတက်လာမည့် animation
const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function InvitationCard() {
  return (
    <section className="bg-[#FAF8F5] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-xl">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative rounded-t-full rounded-b-xl border border-[#D4AF37]/80 bg-white px-6 pt-24 pb-12 text-center shadow-[0_10px_40px_rgba(212,175,55,0.08)] sm:px-12 sm:pt-32 sm:pb-16"
        >
          {/* အတွင်းဘောင် အလှလိုင်း (Double Arch border effect) */}
          <div className="pointer-events-none absolute inset-2.5 rounded-t-full rounded-b-lg border border-stone-300/80" />

          {/* ခေါင်းစဉ် */}
          <motion.h2
            variants={itemVariants}
            className="text-xl font-bold tracking-wider text-stone-900 sm:text-2xl"
          >
            နှစ်ဖက်မိဘများ နှင့် အတူ
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="my-6 mx-auto h-0.5 w-12 bg-[#D4AF37]"
          />

          {/* သတို့သားဘက် အချက်အလက်များ */}
          <motion.div
            variants={itemVariants}
            className="space-y-1 text-sm text-stone-700 sm:text-base"
          >
            <p className="text-xs text-stone-500 sm:text-sm">
              (ဦးဝုန်ရှန်းမန်)၊ ဦးလျန်းရှန်းအောင် + ဒေါ်ထက်ထက်ကျော် နှင့် မနိန်ဒိမ့်ဝုန် တို့၏ ညီ/မောင်၊
            </p>
            <p className="text-xs text-stone-500 sm:text-sm">
              မောင်ခန့်ရှန်းမုန် ၏ အကို
            </p>
            <p className="font-semibold text-stone-900">
              ဦးခိုင်ခိုမန် + ဒေါ်ကျင်းလျန်းဒိမ် တို့၏သား
            </p>
          </motion.div>

          {/* သတို့သား အမည် */}
          <motion.div variants={itemVariants} className="my-4">
            <h3 className="text-2xl font-bold tracking-wide text-stone-900 sm:text-3xl">
              မောင် ခုပ်လမ်းထွန်း
            </h3>
            <p className="mt-1 text-xs text-stone-600 sm:text-sm">
              (အလယ်ရိုးမ ဓမ္မကျမ်းစာကျောင်း ကျောင်းအုပ်ကြီး)
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="my-3 text-sm font-medium text-stone-600"
          >
            နှင့်
          </motion.p>

          {/* သတို့သမီးဘက် အချက်အလက်များ */}
          <motion.div
            variants={itemVariants}
            className="space-y-1 text-sm text-stone-700 sm:text-base"
          >
            <p className="text-xs text-stone-500 sm:text-sm">
              ဦးသော်ပိုင်စိုး + ဒေါ်အိအိလွင် တို့၏ညီမ
            </p>
            <p className="font-semibold text-stone-900">
              (ဦးကိုကိုလေး) + ဒေါ်ဇင်မာစိုး တို့၏ သမီး
            </p>
          </motion.div>

          {/* သတို့သမီး အမည် */}
          <motion.div variants={itemVariants} className="my-4">
            <h3 className="text-2xl font-bold tracking-wide text-stone-900 sm:text-3xl">
              မ ချယ်ရီလွင်
            </h3>
            <p className="mt-1 text-xs text-stone-600 sm:text-sm">
              (MTC ဒုတိယနှစ်)
            </p>
          </motion.div>

          {/* ဖိတ်ကြားစာသား */}
          <motion.p
            variants={itemVariants}
            className="mt-8 text-xs leading-relaxed text-stone-700 sm:text-sm"
          >
            တို့၏ ထိမ်းမြားမင်္ဂလာဆောင်ခြင်း အခမ်းအနားသို့ တက်ရောက်အားပေးကြပါရန် နွေးထွေးစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
          </motion.p>

          {/* ကျမ်းချက် */}
          <motion.div
            variants={itemVariants}
            className="mt-6 rounded-md bg-stone-50 px-4 py-3 text-xs italic leading-relaxed text-stone-600 sm:text-sm"
          >
            <p className="mb-1 font-semibold not-italic text-stone-700">
              ရှင်မဿဲခရစ်ဝင် ၁၉:၆
            </p>
            <p>
              “ထို့ကြောင့် လင်မယားတို့သည် နှစ်ဦး မဟုတ် တဦးတည်းဖြစ်၏။ ဘုရားသခင်ဘက်စပ်၍ ထမ်းဘိုးတင်တော်မူသောအရာကို လူမခွဲမခွါစေနှင့်ဟု မိန့်တော်မူ၏။”
            </p>
          </motion.div>

          {/* နေ့ရက်၊ အချိန်နှင့် နေရာ */}
          <motion.div
            variants={itemVariants}
            className="mt-6 space-y-1 border-t border-stone-200 pt-4 text-xs text-stone-600 sm:text-sm"
          >
            <p className="font-semibold text-stone-800">
              နေ့ရက် - ၀၁. ၀၁. ၂၀၂၇ ( သောကြာနေ့ )
            </p>
            <p>အချိန် - နံနက် (၀၉ : ၀၀) နာရီမှ နေ့လည် (၁၂ : ၀၀) နာရီထိ။</p>
            <p className="pt-1 text-stone-700">
              နေရာ - ၆၉ x ၂၇ ထောင့်၊ သတ္တမနေ့အသင်းတော်၊
              <br />
              ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးတိုင်း။
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}