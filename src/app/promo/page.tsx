"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Film,
  Download,
  Copy,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Volume2,
  Monitor,
  Smartphone,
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

const SHARE_COPY = `Слово.AI — персональный AI-репетитор по русскому языку на базе Gemini 3.5 Flash-Lite и векторного RAG: от фонетики A1 до риторики C2. 5 бесплатных уроков, 10 минут практики в день со сбросом ровно в полдень, а в тарифе Pro через Stripe — проверка произношения, Speaking, Listening и глубокий разбор ошибок без ограничений по времени: https://project-saas-rep-1.vercel.app`;

const VOICEOVER_SCRIPT = `«Звони́т или зво́нит? Надеть или одеть? Встречайте Слово Эй-Ай — вашего персонального ИИ-репетитора по русскому языку на базе Gemini три и пять Flash Lite и векторного РАГ. Три этапа от А-один до Цэ-два, пять бесплатных уроков, квизы и десять минут практики в день со сбросом в полдень. А в тарифе Про через Страйп — проверка произношения, диалоги, аудирование и разбор ошибок без лимитов!»`;

export default function PromoVideoPage() {
  const [activeFormat, setActiveFormat] = useState<"16x9" | "9x16">("16x9");
  const [copiedShare, setCopiedShare] = useState(false);

  const handleCopyShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(SHARE_COPY);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#D8D2CF] text-[#2E3604] flex flex-col">
      {/* Header */}
      <header className="border-b border-[#4E5E07]/30 bg-[#2E3604] text-[#D8D2CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4E5E07]/40 hover:bg-[#4E5E07]/70 px-3.5 py-2 text-xs font-bold text-[#E19D29] border border-[#E19D29]/30 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Назад к AI-репетитору</span>
            </Link>
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-3xl sm:text-4xl text-[#E19D29] leading-none">
                Слово.AI — Промо-ролик (/brag --voice)
              </h1>
              <Badge variant="amber">HyperFrames • 16:9 & 9:16</Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a href="/promo/brag-16x9.mp4" download="slovo-ai-brag-16x9.mp4">
              <Button variant="amber" size="sm">
                <Download className="w-4 h-4" />
                <span>Скачать 16:9 (.mp4)</span>
              </Button>
            </a>
            <a href="/promo/brag-9x16.mp4" download="slovo-ai-brag-9x16.mp4">
              <Button
                variant="outline"
                size="sm"
                className="border-[#E19D29] text-[#E19D29] hover:bg-[#E19D29]/15"
              >
                <Download className="w-4 h-4" />
                <span>Скачать 9:16 (.mp4)</span>
              </Button>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8 flex-1">
        {/* Format Switcher & Main Video Player */}
        <Card className="border-2 border-[#4E5E07] bg-[#2E3604] text-[#D8D2CF] shadow-2xl overflow-hidden">
          <CardHeader className="border-b border-[#8D8179]/25">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="amber">/brag --voice • Русская озвучка + Музыка + SFX</Badge>
                  <Badge variant="default" className="bg-[#4E5E07] text-white">
                    22 сек • 30 FPS
                  </Badge>
                </div>
                <CardTitle className="font-heading text-4xl text-[#E19D29] pt-1">
                  Официальный рекламный ролик «Слово.AI»
                </CardTitle>
                <CardDescription className="text-[#D8D2CF]/80">
                  Сгенерировано через навык <code>/brag --voice</code> и движок HyperFrames в фирменных цветах (<code>#2E3604</code>, <code>#4E5E07</code>, <code>#E19D29</code>, <code>#D8D2CF</code>, <code>#8D8179</code>) и шрифтах <strong>Great Vibes</strong> + <strong>Geist Mono</strong>.
                </CardDescription>
              </div>

              <div className="inline-flex rounded-xl bg-[#4E5E07]/35 p-1 border border-[#E19D29]/30">
                <button
                  type="button"
                  onClick={() => setActiveFormat("16x9")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeFormat === "16x9"
                      ? "bg-[#E19D29] text-[#2E3604] shadow"
                      : "text-[#D8D2CF] hover:text-white"
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  <span>Горизонтальный 16:9 (1920×1080)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFormat("9x16")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeFormat === "9x16"
                      ? "bg-[#E19D29] text-[#2E3604] shadow"
                      : "text-[#D8D2CF] hover:text-white"
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Вертикальный 9:16 (Reels / Shorts / TikTok)</span>
                </button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6 flex flex-col items-center">
            {activeFormat === "16x9" ? (
              <div className="w-full max-w-4xl rounded-2xl overflow-hidden border-2 border-[#E19D29] shadow-2xl bg-black">
                <video
                  key="video-16x9"
                  src="/promo/brag-16x9.mp4"
                  poster="/promo/brag-poster.jpg"
                  controls
                  playsInline
                  className="w-full aspect-video"
                />
              </div>
            ) : (
              <div className="w-full max-w-sm rounded-3xl overflow-hidden border-2 border-[#E19D29] shadow-2xl bg-black">
                <video
                  key="video-9x16"
                  src="/promo/brag-9x16.mp4"
                  poster="/promo/brag-poster-9x16.jpg"
                  controls
                  playsInline
                  className="w-full aspect-[9/16]"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Share Copy & Voiceover Script */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-2 border-[#4E5E07]/40 bg-white/90">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="default">share-copy.txt</Badge>
                <Button size="sm" variant="amber" onClick={handleCopyShare}>
                  {copiedShare ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Скопировано!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Копировать текст поста</span>
                    </>
                  )}
                </Button>
              </div>
              <CardTitle className="font-heading text-3xl text-[#2E3604] pt-1">
                Готовый текст для публикации в соцсетях
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-[#D8D2CF]/60 p-4 border border-[#8D8179]/35 text-sm leading-relaxed text-[#2E3604]">
                {SHARE_COPY}
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-[#4E5E07]/40 bg-white/90">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="amber">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Русская дикторская озвучка (--voice)</span>
                </Badge>
                <span className="text-xs text-[#8D8179]">21.5 сек • Синхронизация по битам</span>
              </div>
              <CardTitle className="font-heading text-3xl text-[#2E3604] pt-1">
                Дикторский скрипт ролика
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-[#2E3604] text-[#D8D2CF] p-4 border border-[#E19D29]/30 text-sm leading-relaxed">
                {VOICEOVER_SCRIPT}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 5-Scene Storyboard Overview */}
        <Card className="border border-[#8D8179]/40 bg-white/85">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Film className="w-5 h-5 text-[#4E5E07]" />
              <span>Раскадровка ролика (brag-plan.md • 5 сцен • 22 секунды)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
            {[
              {
                time: "0.0s – 4.0s",
                title: "1. Орфоэпический хук",
                desc: "Исправление «зво́нит → звони́т», «одеть → надеть» и раскрытие логотипа «Ъ Слово.AI».",
              },
              {
                time: "4.0s – 9.5s",
                title: "2. Этапы A1–C2 и Free",
                desc: "Начальный, Продвинутый, Эксперт, 5 бесплатных уроков и таймер 10 минут со сбросом в 12:00.",
              },
              {
                time: "9.5s – 15.5s",
                title: "3. Грамматика и RAG",
                desc: "Живая проверка текста моделью gemini-3.5-flash-lite и поиск по 27 чанкам векторного RAG.",
              },
              {
                time: "15.5s – 19.5s",
                title: "4. PRO Студия и Stripe",
                desc: "Проверка произношения (96%), Speaking, Listening (0.8x–1.2x), разбор ошибок и Stripe Pro ($19/мес).",
              },
              {
                time: "19.5s – 22.0s",
                title: "5. Финальный пэкшот",
                desc: "Слоган «Говорите и пишите по-русски безупречно» и ссылка project-saas-rep-1.vercel.app.",
              },
            ].map((sc, i) => (
              <div
                key={i}
                className="rounded-xl bg-[#D8D2CF]/50 p-3.5 border border-[#8D8179]/30 space-y-1.5"
              >
                <Badge variant="amber" className="text-[10px]">
                  {sc.time}
                </Badge>
                <div className="font-bold text-[#2E3604]">{sc.title}</div>
                <p className="text-[#8D8179] leading-relaxed">{sc.desc}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
