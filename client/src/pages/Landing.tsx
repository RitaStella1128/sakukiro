import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

// LP方針:
// - 見せ場はひとつ。実画面のテンキーで金額を打ち、ENTERで履歴に1行増えるまでを見せる。
// - 色・2px罫線・角丸なし・影なしはアプリの入力画面に合わせる。オレンジは主ボタンと実画面の中だけ。
// - 実画面は public/lp/ の撮影画像(見本データ)。ライト表示で撮っているため、LPも常にライトで組む。
// - コピーはLP固有のため共有辞書(LanguageContext)には載せず、言語切替だけを本体と共有する。

const COPY = {
  ja: {
    pageTitle: "サクキロ | 開くとテンキーが出る家計簿",
    pageDescription:
      "サクキロは、開くとテンキーが出る家計簿です。金額を打ってENTERを押すと、1件記録されます。無料、登録なしで、スマホのブラウザからそのまま使えます。",
    brand: "サクキロ",
    openApp: "アプリを開く",
    switchTo: "English",
    heroTitle: ["レジを出たら、", "金額を打って終わり。"],
    heroLead: [
      "サクキロは、開くとテンキーが出る家計簿です。",
      "金額を打ってENTERを押すと、1件記録されます。",
      "家計簿が続かなかった人のために作りました。",
    ],
    heroNote: ["無料。登録もインストールもいりません。", "スマホのブラウザでそのまま開きます。"],
    demoType: "金額を打って、ENTER",
    demoRow: "履歴に1行増える",
    demoReplay: "もう一度見る",
    demoScreenAlt:
      "サクキロの入力画面。テンキーで1,280と打ち、備考にランチと入れてENTERを押すと、SAVEDと表示される",
    demoRowAlt: "サクキロの履歴。いちばん上に、マイナス1,280円、食費、ランチの行が増えている",
    handTitle: "袋を持ったまま、|片手で打つ。",
    handBody: [
      "数字のキーとENTERは、画面の下側にまとめています。買い物袋で片手がふさがっていても、もう片方の親指で打てます。",
      "カテゴリは、はじめから食費が選ばれています。違うときだけ変えてください。備考は空のままでも記録できます。",
    ],
    handAlt: "サクキロのテンキー。画面の下側に0から9までの数字と、右下に縦長のENTERキーが並ぶ",
    totalTitle: "入った分と使った分を、|まとめて見る。",
    totalBody: [
      "給料や返金などの収入も、同じテンキーで記録できます。",
      "履歴を開くと、これまでの収入と支出、その差引がいちばん上に出ます。打ち間違えた記録は、あとから直せます。",
    ],
    entryLabel: "入力画面の切り替え",
    expense: "支出",
    income: "収入",
    expenseAlt: "支出を選び、1,280、食費、ランチと入力した画面",
    incomeAlt: "収入を選び、12,000、副業、原稿料と入力した画面",
    historyAlt: "履歴の画面。収入12,000円、支出2,568円、差引プラス9,432円の下に、5件の記録が並ぶ",
    moreTitle: "ほかに|できること",
    more: [
      { title: "ポイント払い", body: "金額の左にある記号を押すと、ポイントで払った分として記録できます。" },
      { title: "6つの通貨", body: "円、米ドル、ユーロ、ポンド、ウォン、人民元から選べます。" },
      { title: "電波のない場所", body: "一度開いたあとは、電波がなくても開いて記録できます。" },
      { title: "CSVの書き出し", body: "記録をまとめてCSVファイルに書き出せます。" },
    ],
    priceTitle: "無料です。",
    priceBody: "アプリ内課金も、月額料金もありません。会員登録もいりません。",
    limitsTitle: "使う前に、|知っておいてほしいこと",
    limits: [
      "記録は、開いたブラウザの中だけに保存します。記録をサーバーに送ることはありません。",
      "機種やブラウザを変えると、記録は引き継がれません。残したい記録は、CSVに書き出してください。",
      "書き出したCSVを読み込んで、記録を戻すことはできません。",
      "ブラウザのデータを消すと、記録も消えます。",
    ],
    startTitle: "ホーム画面に置くと、|すぐ開けます。",
    startBody:
      "ストアからのダウンロードはいりません。はじめて開いたときだけ、使い方の説明が先に出ます。パソコンのブラウザでも使えます。",
    deviceLabel: "使っているスマホ",
    steps: {
      iphone: [
        "Safariで、このページの「アプリを開く」を押します。",
        "共有ボタンを押し、「ホーム画面に追加」を選びます。",
        "ホーム画面にできたアイコンから開きます。",
      ],
      android: [
        "Chromeで、このページの「アプリを開く」を押します。",
        "右上のメニューから「ホーム画面に追加」か「アプリをインストール」を選びます。",
        "ホーム画面にできたアイコンから開きます。",
      ],
    },
    finalTitle: "次の買い物から、|つけてみてください。",
    sampleNote: "画面の金額は、見本のデータです。",
  },
  en: {
    pageTitle: "SAKUKIRO | The expense log that opens on a keypad",
    pageDescription:
      "SAKUKIRO is an expense log that opens on a keypad. Type the amount, press ENTER, and it's recorded. Free, no signup, and it runs in your phone's browser.",
    brand: "SAKUKIRO",
    openApp: "Open the app",
    switchTo: "日本語",
    heroTitle: ["Just paid?", "Type it in. Done."],
    heroLead: [
      "SAKUKIRO is an expense log that opens on a keypad.",
      "Type the amount, press ENTER, and it's recorded.",
      "Made for people who gave up on budgeting apps.",
    ],
    heroNote: ["Free. No signup, nothing to install.", "It opens in your phone's browser."],
    demoType: "Type, then ENTER",
    demoRow: "One more line in your history",
    demoReplay: "Replay",
    demoScreenAlt:
      "The SAKUKIRO entry screen. 12.80 is typed on the keypad, Lunch is added as a note, and pressing ENTER shows SAVED",
    demoRowAlt: "The SAKUKIRO history. A new line at the top reads minus $12.80, Food, Lunch",
    handTitle: "Bag in one hand, keypad in the other.",
    handBody: [
      "The number keys and ENTER sit in the lower part of the screen, so you can type with one thumb while the other hand holds your shopping.",
      "Food is already selected as the category. Change it only when it's something else. You can leave the note empty.",
    ],
    handAlt:
      "The SAKUKIRO keypad. Digits 0 to 9 fill the lower part of the screen, with a tall ENTER key at the bottom right",
    totalTitle: "See what came in and what went out.",
    totalBody: [
      "Salary, refunds and other income go in on the same keypad.",
      "Open the history and your income, your spending and the balance so far are at the top. If you mistype something, you can fix it later.",
    ],
    entryLabel: "Switch the entry screen",
    expense: "Expense",
    income: "Income",
    expenseAlt: "The entry screen with Expense selected, showing 12.80, Food and Lunch",
    incomeAlt: "The entry screen with Income selected, showing 120, Freelance and Article fee",
    historyAlt:
      "The history screen. Income $120.00, spending $25.68 and a balance of plus $94.32, above five records",
    moreTitle: "What else it does",
    more: [
      { title: "Points", body: "Tap the symbol next to the amount to log something you paid for with points." },
      { title: "Six currencies", body: "Choose from yen, US dollars, euros, pounds, won and yuan." },
      { title: "No signal", body: "Once you've opened it, it opens and records without a connection." },
      { title: "CSV export", body: "Save all your records to a CSV file." },
    ],
    priceTitle: "It's free.",
    priceBody: "No in-app purchases, no monthly fee, and no account to create.",
    limitsTitle: "Before you start",
    limits: [
      "Records are kept only in the browser you use. They are never sent to a server.",
      "They don't move with you to a new phone or another browser. Export a CSV of anything you want to keep.",
      "A CSV can't be loaded back in to restore your records.",
      "Clearing your browser's data deletes your records too.",
    ],
    startTitle: "Put it on your home screen.",
    startBody:
      "There's nothing to download from a store. The first time you open it, a short guide comes up before the keypad. It also works in a desktop browser.",
    deviceLabel: "Your phone",
    steps: {
      iphone: [
        "In Safari, tap “Open the app” on this page.",
        "Tap the share button and choose “Add to Home Screen”.",
        "Open it from the new icon on your home screen.",
      ],
      android: [
        "In Chrome, tap “Open the app” on this page.",
        "From the menu at the top right, choose “Add to Home screen” or “Install app”.",
        "Open it from the new icon on your home screen.",
      ],
    },
    finalTitle: "Start with the next thing you buy.",
    sampleNote: "Amounts shown on the screens are sample data.",
  },
} as const;

type Language = keyof typeof COPY;
type Copy = (typeof COPY)[Language];

// 最初の画面のデモ。[public/lp/ の画像名, 次のコマまでのミリ秒]。
// 打鍵は実際の入力順。日本語は1,280円、英語は$12.80なのでコマ数が違う。
const ENTRY_FRAMES: Record<Language, ReadonlyArray<readonly [string, number]>> = {
  ja: [
    ["type-0", 700],
    ["type-1", 260],
    ["type-2", 260],
    ["type-3", 260],
    ["type-4", 600],
    ["note", 900],
    ["saved", 0],
  ],
  en: [
    ["type-0", 700],
    ["type-1", 260],
    ["type-2", 260],
    ["type-3", 260],
    ["type-4", 260],
    ["type-5", 600],
    ["note", 900],
    ["saved", 0],
  ],
};

const WRAP = "mx-auto w-full max-w-[1120px] px-4";
const SECTION = "py-16 lg:py-24";
// アプリの入力画面と同じ端末標準のゴシック体。太字の日本語が細く出ないよう和文の書体名も挙げる。
const FONT_FAMILY = 'ui-sans-serif, system-ui, "Hiragino Sans", "Noto Sans JP", sans-serif';
const H2 = "text-balance text-[clamp(25px,7.8vw,28px)] font-extrabold leading-[1.3] tracking-normal lg:text-4xl";

const shotUrl = (language: Language, name: string) => `/lp/${language}-${name}.webp`;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 日本語はブラウザが文字単位で折り返すため、見出しが語の途中で割れることがある。
// コピー内の "|" を文節境界とみなし、各文節を nowrap で包んでそこだけで改行させる。
// 区切りを含まない文字列(英語)はそのまま返すので通常の折り返しになる。
function Phrased({ text }: { text: string }) {
  if (!text.includes("|")) return <>{text}</>;

  return (
    <>
      {text.split("|").map((phrase) => (
        <span key={phrase} className="inline-block whitespace-nowrap">
          {phrase}
        </span>
      ))}
    </>
  );
}

function OpenAppLink({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center justify-center whitespace-nowrap border-2 border-black bg-primary font-extrabold text-black active:bg-black active:text-white ${
        compact ? "min-h-12 px-4 text-base sm:px-6" : "min-h-16 px-10 text-xl"
      }`}
    >
      {label}
    </Link>
  );
}

function Screen({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={780}
      height={1688}
      loading="lazy"
      className={`block aspect-[390/842] h-auto w-full border-2 border-black object-cover object-top ${className}`}
    />
  );
}

function Switch<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex max-w-sm gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`min-h-12 flex-1 border-2 border-black px-4 font-extrabold ${
            option.value === value ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

// 実画面を打鍵の順に1回だけ切り替え、SAVEDのあとに履歴の行を1つ下へずらして新しい行を見せる。
function EntryDemo({ copy, language }: { copy: Copy; language: Language }) {
  const frames = ENTRY_FRAMES[language];
  const last = frames.length - 1;
  const [reduced] = useState(prefersReducedMotion);
  const [step, setStep] = useState(reduced ? last : 0);
  const [run, setRun] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const saved = step === last;

  useEffect(() => {
    const target = screenRef.current;
    if (reduced || !target) return;

    let cancelled = false;
    let timer: number | undefined;

    const show = (index: number) => {
      if (cancelled) return;
      setStep(index);
      if (index < last) timer = window.setTimeout(() => show(index + 1), frames[index][1]);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // 途中のコマが白く抜けないよう、全コマを読み終えてから始める。
        const ready = frames.map(([name]) => {
          const image = new Image();
          image.src = shotUrl(language, name);
          return image.decode().catch(() => undefined);
        });
        void Promise.all(ready).then(() => show(0));
      },
      { threshold: 0.3 },
    );
    observer.observe(target);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [run, reduced, frames, last, language]);

  return (
    <div className="mx-auto grid w-full max-w-[300px] gap-6 xl:mx-0 xl:max-w-none xl:grid-cols-[300px_minmax(0,340px)]">
      <div>
        <div className="flex min-h-11 items-center justify-between gap-3">
          <p className="font-bold">{copy.demoType}</p>
          {!reduced && (
            <button
              type="button"
              onClick={() => setRun((count) => count + 1)}
              className={`min-h-11 whitespace-nowrap underline underline-offset-4 ${saved ? "" : "invisible"}`}
            >
              {copy.demoReplay}
            </button>
          )}
        </div>
        <div ref={screenRef} role="img" aria-label={copy.demoScreenAlt} className="relative border-2 border-black">
          {frames.map(([name], index) => (
            <img
              key={name}
              src={shotUrl(language, name)}
              alt=""
              width={780}
              height={1688}
              className={`block aspect-[390/842] h-auto w-full object-cover object-top ${
                index === 0 ? "" : "absolute inset-0"
              } ${
                index === step ? "" : "invisible"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-end">
        <p className="mb-3 font-bold">{copy.demoRow}</p>
        {/* 2行ぶんの窓。3行を縦に並べ、最初は1行ぶん上にずらして新しい行を隠しておく。 */}
        <div className="@container">
          <div
            role="img"
            aria-label={copy.demoRowAlt}
            className="overflow-hidden"
            style={{ height: "calc(100cqw * 224 / 358 + 12px)" }}
          >
            <div
              className={`grid gap-3 ${reduced ? "" : "transition-transform duration-500 ease-out"}`}
              style={{ transform: saved ? "none" : "translateY(calc(-100% / 3 - 4px))" }}
            >
              {["row-1", "row-2", "row-3"].map((name) => (
                <img
                  key={name}
                  src={shotUrl(language, name)}
                  alt=""
                  width={716}
                  height={224}
                  className="block h-auto w-full"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const { language, toggleLanguage } = useLanguage();
  const copy = COPY[language];
  const [entry, setEntry] = useState<"expense" | "income">("expense");
  const [device, setDevice] = useState<"iphone" | "android">("iphone");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // index.html はアプリ本体と共用なので、LPを開いている間だけ題名・説明・正規URLを差し替える。
  useEffect(() => {
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previous = {
      title: document.title,
      description: description?.content ?? "",
      canonical: canonical?.href ?? "",
    };

    document.title = copy.pageTitle;
    if (description) description.content = copy.pageDescription;
    if (canonical) canonical.href = new URL("/lp", canonical.href).href;

    return () => {
      document.title = previous.title;
      if (description) description.content = previous.description;
      if (canonical) canonical.href = previous.canonical;
    };
  }, [copy]);

  return (
    <div
      className="min-h-screen overflow-x-clip bg-white text-base leading-[1.7] tracking-[0.02em] text-black [word-break:auto-phrase]"
      style={{ fontFamily: FONT_FAMILY }}
    >
      <header className="border-b-2 border-black">
        <div className={`${WRAP} flex min-h-[72px] items-center justify-between gap-3`}>
          <span className="flex items-center gap-3 text-lg font-extrabold sm:text-xl">
            <img src="/icon-v2-192.png" alt="" width={40} height={40} className="border-2 border-black" />
            <span className="max-[359px]:sr-only">{copy.brand}</span>
          </span>
          <div className="flex items-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={toggleLanguage}
              lang={language === "ja" ? "en" : "ja"}
              className="min-h-11 whitespace-nowrap underline underline-offset-4"
            >
              {copy.switchTo}
            </button>
            <OpenAppLink label={copy.openApp} compact />
          </div>
        </div>
      </header>

      <main>
        {/* 最初の画面: 打つ → 履歴に1行増える、を左から右へ */}
        <section
          className={`${WRAP} grid gap-12 pb-16 pt-10 md:grid-cols-[minmax(0,1fr)_300px] md:gap-6 xl:ml-[max(16px,calc((100%-1088px)/2))] xl:mr-[max(16px,calc((100%-1088px)/2-100px))] xl:w-auto xl:max-w-none xl:grid-cols-[minmax(480px,1fr)_minmax(0,664px)] xl:px-0 xl:pb-[72px]`}
        >
          <div className="md:pt-14">
            <h1 className="text-[clamp(28px,8.7vw,34px)] font-extrabold leading-[1.3] tracking-normal md:text-4xl md:leading-[1.3] xl:text-5xl xl:leading-[1.3]">
              {copy.heroTitle.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mb-8 mt-6 text-lg leading-[1.7]">
              {copy.heroLead.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <OpenAppLink label={copy.openApp} />
            <p className="mt-4">
              {copy.heroNote.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
          <EntryDemo key={language} copy={copy} language={language} />
        </section>

        {/* 場面1: 片手で打つ */}
        <section className="border-t-2 border-black">
          <div className={`${WRAP} ${SECTION} grid items-center gap-10 md:grid-cols-2 lg:grid-cols-[440px_1fr] lg:gap-20`}>
            <img
              src={shotUrl(language, "type-0")}
              alt={copy.handAlt}
              width={780}
              height={1016}
              loading="lazy"
              className="order-last block aspect-[390/508] h-auto w-full border-2 border-black object-cover object-bottom md:order-none"
            />
            <div>
              <h2 className={H2}>
                <Phrased text={copy.handTitle} />
              </h2>
              {copy.handBody.map((paragraph) => (
                <p key={paragraph} className="mt-6 max-w-[34em]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 場面2: 収入と支出をまとめて見る(集計は全期間の合計) */}
        <section className="bg-[var(--color-grey-100)]">
          <div
            className={`${WRAP} ${SECTION} grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_260px_340px] lg:gap-12`}
          >
            <div className="md:col-span-2 lg:col-span-1">
              <h2 className={H2}>
                <Phrased text={copy.totalTitle} />
              </h2>
              {copy.totalBody.map((paragraph) => (
                <p key={paragraph} className="mt-6 max-w-[34em]">
                  {paragraph}
                </p>
              ))}
              <div className="mt-8">
                <Switch
                  label={copy.entryLabel}
                  value={entry}
                  onChange={setEntry}
                  options={[
                    { value: "expense", label: copy.expense },
                    { value: "income", label: copy.income },
                  ]}
                />
              </div>
            </div>
            <Screen
              src={shotUrl(language, entry === "expense" ? "note" : "income")}
              alt={entry === "expense" ? copy.expenseAlt : copy.incomeAlt}
              className="mx-auto max-w-[300px] self-end"
            />
            <Screen
              src={shotUrl(language, "history")}
              alt={copy.historyAlt}
              className="mx-auto max-w-[340px] self-end"
            />
          </div>
        </section>

        {/* そのほか: 文だけ */}
        <section className={`${WRAP} ${SECTION} grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-20`}>
          <h2 className={H2}>
            <Phrased text={copy.moreTitle} />
          </h2>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {copy.more.map(({ title, body }) => (
              <div key={title}>
                <dt className="text-xl font-extrabold">{title}</dt>
                <dd className="mt-2">{body}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 料金と制約 */}
        <section className="border-t-2 border-black">
          <div className={`${WRAP} ${SECTION} grid gap-14 lg:grid-cols-[1fr_600px] lg:gap-12`}>
            <div>
              <h2 className={H2}>{copy.priceTitle}</h2>
              <p className="mt-6 max-w-[24em]">{copy.priceBody}</p>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold leading-[1.3] tracking-normal">
                <Phrased text={copy.limitsTitle} />
              </h2>
              <ul className="mt-6 list-disc space-y-3 pl-6">
                {copy.limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 始め方 */}
        <section className="border-t-2 border-black">
          <div className={`${WRAP} ${SECTION}`}>
            <h2 className={H2}>
              <Phrased text={copy.startTitle} />
            </h2>
            <p className="mb-8 mt-6 max-w-[38em]">{copy.startBody}</p>
            <Switch
              label={copy.deviceLabel}
              value={device}
              onChange={setDevice}
              options={[
                { value: "iphone", label: "iPhone" },
                { value: "android", label: "Android" },
              ]}
            />
            <ol className="mt-8 max-w-[38em] list-decimal space-y-4 pl-7 text-lg marker:font-extrabold">
              {copy.steps[device].map((text) => (
                <li key={text} className="pl-2">
                  {text}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 主ボタン再掲 */}
        <section className="border-t-2 border-black">
          <div
            className={`${WRAP} ${SECTION} flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between`}
          >
            <h2 className={H2}>
              <Phrased text={copy.finalTitle} />
            </h2>
            <OpenAppLink label={copy.openApp} />
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-black">
        <div className={`${WRAP} flex flex-wrap items-center justify-between gap-2 py-6`}>
          <span className="font-bold">サクキロ (SAKUKIRO)</span>
          <span>{copy.sampleNote}</span>
        </div>
      </footer>
    </div>
  );
}
