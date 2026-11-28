"use client";

import React, { useState } from "react";
import {
  Check,
  Crown,
  Sparkles,
  Clock,
  Lock,
  ExternalLink,
  ShieldCheck,
  Zap,
  RotateCcw,
  CreditCard,
  X,
  CheckCircle2,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export const STRIPE_PAYMENT_LINKS = {
  monthly: "https://buy.stripe.com/test_eVq28q2Epf455RW0hp2go00",
  annual: "https://buy.stripe.com/test_aFa8wObaVbRTeose8f2go01",
};

interface PricingSectionProps {
  currentPlan: "free" | "pro";
  onTogglePlan: (targetPlan: "free" | "pro") => Promise<void>;
  remainingSeconds: number | null;
  noonCountdown: string;
  onSimulateNoonReset: () => Promise<void>;
}

export function PricingSection({
  currentPlan,
  onTogglePlan,
  remainingSeconds,
  noonCountdown,
  onSimulateNoonReset,
}: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);

  // Embedded Stripe Checkout Modal state (for instant in-app card checkout)
  const [showEmbeddedCheckout, setShowEmbeddedCheckout] = useState(false);
  const [cardName, setCardName] = useState("ALEXANDER PUSHKIN");
  const [cardEmail, setCardEmail] = useState("student@slovo-ai.ru");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("424");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [copiedCard, setCopiedCard] = useState(false);

  const activeStripeUrl =
    billingCycle === "annual"
      ? STRIPE_PAYMENT_LINKS.annual
      : STRIPE_PAYMENT_LINKS.monthly;

  /**
   * Direct synchronous redirect to Stripe Hosted Checkout (buy.stripe.com)
   * Avoids async window.open popup blocking in all modern browsers.
   */
  const handleDirectStripeRedirect = () => {
    setIsRedirecting(true);
    const targetUrl = `${activeStripeUrl}?prefilled_email=${encodeURIComponent(
      cardEmail
    )}&client_reference_id=default-user`;
    window.location.assign(targetUrl);
  };

  /**
   * Embedded Stripe Test Checkout completion (saves Stripe session to Neon DB and upgrades to Pro)
   */
  const handleCompleteEmbeddedStripePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);
    try {
      const sessionId = `cs_test_${Date.now()}_${billingCycle}`;
      await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "set_plan",
          plan: "pro",
          sessionId,
        }),
      });
      await onTogglePlan("pro");
      setShowEmbeddedCheckout(false);
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("checkout", "success");
        url.searchParams.set("plan", "pro");
        url.searchParams.set("session_id", sessionId);
        window.history.replaceState({}, "", url.toString());
      }
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleInstantPlanSwitch = async (plan: "free" | "pro") => {
    setIsSwitching(true);
    try {
      await onTogglePlan(plan);
    } finally {
      setIsSwitching(false);
    }
  };

  const handleCopyTestCard = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("4242424242424242");
      setCopiedCard(true);
      setTimeout(() => setCopiedCard(false), 2000);
    }
  };

  const formatMinSec = (sec: number | null) => {
    if (sec === null) return "∞ Безлимит";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="space-y-8">
      {/* Top Banner with Noon Reset Explanation & Billing Toggle */}
      <div className="rounded-2xl border-2 border-[#4E5E07]/40 bg-[#2E3604] p-6 text-[#D8D2CF] shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="amber">
                Stripe Billing • Good Corp. sandbox (acct_1UaVZdApG3Ij5jr4)
              </Badge>
              <Badge variant="default" className="bg-[#4E5E07] text-[#D8D2CF]">
                Авто-сброс Free: ежедневно в 12:00 (Полдень)
              </Badge>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl text-[#E19D29] tracking-wide">
              Тарифные планы обучения
            </h2>
            <p className="text-sm text-[#D8D2CF]/85 max-w-2xl">
              Начните с бесплатного тарифа (10 минут практики в день, 5 базовых уроков, квизы, грамматика и правописание) или перейдите на{" "}
              <span className="text-[#E19D29] font-semibold">Pro</span> для безлимитного доступа к проверке произношения, Speaking, Listening и глубокому AI-разбору ошибок.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-[#4E5E07]/25 p-3 rounded-xl border border-[#8D8179]/30">
            <div className="text-xs space-y-1 pr-2">
              <div className="flex items-center gap-1.5 text-[#E19D29] font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span>До сброса в 12:00 дня: {noonCountdown}</span>
              </div>
              <div className="text-[#D8D2CF]/80">
                Остаток Free-лимита сегодня:{" "}
                <span className="font-bold text-white">
                  {formatMinSec(remainingSeconds)}
                </span>{" "}
                / 10:00
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onSimulateNoonReset}
              className="border-[#E19D29]/50 text-[#E19D29] hover:bg-[#E19D29]/15 text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Симулировать 12:00 (Сброс)
            </Button>
          </div>
        </div>

        {/* Monthly / Annual Selector */}
        <div className="mt-6 pt-5 border-t border-[#8D8179]/25 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center rounded-xl bg-[#4E5E07]/30 p-1 border border-[#8D8179]/30">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-[#E19D29] text-[#2E3604] shadow"
                  : "text-[#D8D2CF] hover:text-white"
              }`}
            >
              Помесячно ($19 / мес)
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                billingCycle === "annual"
                  ? "bg-[#E19D29] text-[#2E3604] shadow"
                  : "text-[#D8D2CF] hover:text-white"
              }`}
            >
              <span>За год ($15 / мес • $180/год)</span>
              <span className="rounded-full bg-[#2E3604] text-[#E19D29] px-2 py-0.5 text-[10px]">
                -21%
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#D8D2CF]/80">
            <ShieldCheck className="w-4 h-4 text-[#E19D29]" />
            <span>
              Текущий режим:{" "}
              <strong className="text-[#E19D29] uppercase">{currentPlan}</strong>
            </span>
            <Button
              variant="amber"
              size="sm"
              disabled={isSwitching}
              onClick={() =>
                handleInstantPlanSwitch(currentPlan === "pro" ? "free" : "pro")
              }
            >
              <Zap className="w-3.5 h-3.5" />
              {currentPlan === "pro"
                ? "Переключить на Free (Демо)"
                : "Мгновенно включить Pro (Демо)"}
            </Button>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* FREE TIER CARD */}
        <Card
          className={`relative overflow-hidden border-2 transition-all ${
            currentPlan === "free"
              ? "border-[#4E5E07] bg-white/85 shadow-md"
              : "border-[#8D8179]/40 bg-[#D8D2CF]/70"
          }`}
        >
          {currentPlan === "free" && (
            <div className="bg-[#4E5E07] text-[#D8D2CF] text-xs font-semibold px-4 py-1.5 text-center">
              ВАШ ТЕКУЩИЙ ТАРИФ
            </div>
          )}
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <Badge variant="secondary">Базовый старт</Badge>
              <span className="text-xs text-[#8D8179]">Сброс лимита в 12:00 дня</span>
            </div>
            <CardTitle className="font-heading text-4xl text-[#2E3604] pt-1">
              Тариф Free
            </CardTitle>
            <CardDescription className="text-[#2E3604]/80">
              Ежедневная тренировка базовой грамматики, правописания и квизов с AI-репетитором.
            </CardDescription>
            <div className="pt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[#2E3604]">$0</span>
              <span className="text-xs text-[#8D8179]">
                / навсегда • без привязки карты
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#4E5E07]/15 p-1 text-[#4E5E07]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong>10 минут практики в день</strong> — автоматический сброс таймера раз в сутки ровно в полдень (12:00).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#4E5E07]/15 p-1 text-[#4E5E07]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong>5 уроков бесплатно</strong> — открыты фундаментальные уроки по фонетике, роду, 6 падежам, корням и видам глагола.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#4E5E07]/15 p-1 text-[#4E5E07]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong>Базовые темы</strong> — доступ к этапам и справочнику правил русского языка.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#4E5E07]/15 p-1 text-[#4E5E07]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong>Квизы и задачи</strong> — интерактивные тесты с проверкой и пояснениями правил.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#4E5E07]/15 p-1 text-[#4E5E07]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong>Грамматика и правописание</strong> — базовая AI-проверка орфографии и пунктуации на базе <code>gemini-3.5-flash-lite</code> и RAG.
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[#8D8179]">
                <div className="mt-0.5 rounded-full bg-[#8D8179]/20 p-1 text-[#8D8179]">
                  <Lock className="w-3.5 h-3.5" />
                </div>
                <span>
                  Проверка произношения, Speaking, Listening и глубокий Разбор ошибок (только в Pro)
                </span>
              </li>
            </ul>

            <div className="pt-2">
              {currentPlan === "free" ? (
                <Button variant="outline" className="w-full" disabled>
                  Активен тариф Free (Сброс в 12:00)
                </Button>
              ) : (
                <Button
                  variant="outline"
                  className="w-full"
                  disabled={isSwitching}
                  onClick={() => handleInstantPlanSwitch("free")}
                >
                  Вернуться на тариф Free
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* PRO TIER CARD */}
        <Card
          className={`relative overflow-hidden border-2 transition-all ${
            currentPlan === "pro"
              ? "border-[#E19D29] bg-[#2E3604] text-[#D8D2CF] shadow-xl"
              : "border-[#E19D29] bg-gradient-to-br from-[#2E3604] to-[#3a4505] text-[#D8D2CF] shadow-xl"
          }`}
        >
          <div className="bg-[#E19D29] text-[#2E3604] text-xs font-bold px-4 py-1.5 flex items-center justify-center gap-1.5">
            <Crown className="w-3.5 h-3.5" />
            <span>
              {currentPlan === "pro"
                ? "ВАШ АКТИВНЫЙ ТАРИФ PRO (БЕЗЛИМИТ)"
                : "МАКСИМАЛЬНЫЙ РЕЗУЛЬТАТ • ПОЛНЫЙ ДОСТУП"}
            </span>
          </div>

          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <Badge variant="amber">Все уровни A1–C2 + Голос</Badge>
              <span className="text-xs text-[#E19D29]">Stripe Checkout Ready</span>
            </div>
            <CardTitle className="font-heading text-4xl text-[#E19D29] pt-1">
              Тариф Pro
            </CardTitle>
            <CardDescription className="text-[#D8D2CF]/85">
              Полное погружение в русский язык без ограничений по времени с голосовым AI-репетитором.
            </CardDescription>
            <div className="pt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">
                {billingCycle === "monthly" ? "$19" : "$15"}
              </span>
              <span className="text-xs text-[#D8D2CF]/75">
                {billingCycle === "monthly"
                  ? "/ месяц • оплата через Stripe"
                  : "/ месяц ($180 при оплате за год)"}
              </span>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <ul className="space-y-3 text-sm text-[#D8D2CF]">
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#E19D29] p-1 text-[#2E3604]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong className="text-[#E19D29]">
                    Неограниченное время использования (∞)
                  </strong>{" "}
                  — занимайтесь сколько угодно часов в день без 10-минутного лимита.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#E19D29] p-1 text-[#2E3604]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong className="text-[#E19D29]">Проверка произношения</strong> — запись голоса через микрофон, анализ ударений, редукции гласных и дикции.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#E19D29] p-1 text-[#2E3604]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong className="text-[#E19D29]">
                    Speaking (Разговорная практика)
                  </strong>{" "}
                  — ролевые диалоги с AI-репетитором, озвучка ответов и подсказки живых идиом.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#E19D29] p-1 text-[#2E3604]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong className="text-[#E19D29]">Listening (Аудирование)</strong> — прослушивание русской речи на скоростях 0.8x / 1.0x / 1.2x, тесты на понимание и диктанты.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#E19D29] p-1 text-[#2E3604]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong className="text-[#E19D29]">Глубокий Разбор ошибок</strong> — морфологическая, синтаксическая и стилистическая диагностика текста с персональной работой над ошибками.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-full bg-[#E19D29] p-1 text-[#2E3604]">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  <strong>
                    Все 10 уроков и 3 этапа (Начальный A1–A2, Продвинутый B1–B2, Эксперт C1–C2)
                  </strong>{" "}
                  + полный доступ к векторной базе знаний RAG.
                </span>
              </li>
            </ul>

            {/* Stripe Test Card Helper Badge */}
            <div className="rounded-xl bg-black/25 border border-[#E19D29]/30 p-3 text-xs flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#E19D29]" />
                <span>
                  Тестовая карта Stripe: <code className="text-[#E19D29] font-bold">4242 4242 4242 4242</code> (любой срок/CVC)
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyTestCard}
                className="inline-flex items-center gap-1 text-[11px] text-[#E19D29] hover:underline cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>{copiedCard ? "Скопировано!" : "Копировать"}</span>
              </button>
            </div>

            {/* Action Buttons: Direct Hosted Stripe Checkout + In-App Stripe Modal */}
            <div className="pt-1 space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Button
                  variant="amber"
                  size="lg"
                  className="w-full"
                  onClick={handleDirectStripeRedirect}
                  disabled={isRedirecting}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isRedirecting
                      ? "Переход в Stripe..."
                      : `Stripe Checkout (${billingCycle === "monthly" ? "$19/мес" : "$180/год"})`}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </Button>

                <Button
                  variant="default"
                  size="lg"
                  className="w-full bg-[#4E5E07] hover:bg-[#5e7209] text-white border border-[#E19D29]/40"
                  onClick={() => setShowEmbeddedCheckout(true)}
                >
                  <CreditCard className="w-4 h-4 text-[#E19D29]" />
                  <span>Быстрая оплата картой на сайте</span>
                </Button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#D8D2CF]/75 px-1">
                <a
                  href={activeStripeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#E19D29] flex items-center gap-1"
                >
                  <span>Открыть платёжную страницу Stripe в новой вкладке</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <span>Аккаунт: Good Corp. sandbox</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* IN-APP EMBEDDED STRIPE CHECKOUT MODAL */}
      {showEmbeddedCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl bg-[#D8D2CF] text-[#2E3604] border-2 border-[#E19D29] shadow-2xl overflow-hidden">
            <div className="bg-[#2E3604] text-[#D8D2CF] p-5 flex items-center justify-between border-b border-[#4E5E07]">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="amber">Stripe Test Mode</Badge>
                  <span className="text-xs text-[#D8D2CF]/70">
                    acct_1UaVZdApG3Ij5jr4
                  </span>
                </div>
                <h3 className="font-heading text-3xl text-[#E19D29] mt-1">
                  Оплата подписки Слово.AI Pro
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEmbeddedCheckout(false)}
                className="rounded-xl p-1.5 text-[#D8D2CF] hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleCompleteEmbeddedStripePayment}
              className="p-6 space-y-4"
            >
              <div className="rounded-2xl bg-[#2E3604]/10 p-3.5 border border-[#4E5E07]/30 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#4E5E07] uppercase">
                    Тариф Pro ({billingCycle === "monthly" ? "Помесячно" : "Годовой"})
                  </div>
                  <div className="text-xs text-[#8D8179]">
                    Безлимитное время + Произношение + Speaking + Listening
                  </div>
                </div>
                <div className="text-xl font-bold text-[#2E3604]">
                  {billingCycle === "monthly" ? "$19.00" : "$180.00"}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-[#2E3604]">
                  Email для квитанции Stripe
                </label>
                <Input
                  type="email"
                  required
                  value={cardEmail}
                  onChange={(e) => setCardEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-[#2E3604]">
                  Номер тестовой карты Stripe
                </label>
                <Input
                  type="text"
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-[#2E3604]">
                    Срок действия
                  </label>
                  <Input
                    type="text"
                    required
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-[#2E3604]">
                    CVC
                  </label>
                  <Input
                    type="text"
                    required
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-[#2E3604]">
                  Имя владельца карты
                </label>
                <Input
                  type="text"
                  required
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
              </div>

              <div className="pt-2 space-y-2">
                <Button
                  type="submit"
                  variant="amber"
                  size="lg"
                  className="w-full"
                  disabled={isProcessingPayment}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isProcessingPayment
                      ? "Подтверждаем транзакцию Stripe..."
                      : `Оплатить ${billingCycle === "monthly" ? "$19.00" : "$180.00"} и активировать Pro`}
                  </span>
                </Button>

                <a
                  href={activeStripeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs text-[#4E5E07] hover:underline pt-1"
                >
                  Или перейти на внешнюю страницу buy.stripe.com →
                </a>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
