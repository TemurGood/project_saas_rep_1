# Hyperframes Composition Brief: Слово.AI

## Objective
Create a short launch-style brag video in Russian with Russian voiceover (`--voice`) for **Слово.AI** (`project_saas_rep_1`).

## Output
- Composition directory: `brag-output/composition/`
- Rendered video (Landscape 16:9): `brag-output/brag.mp4` (1920x1080, 30fps)
- Rendered video (Vertical 9:16): `brag-output/brag-vertical.mp4` (1080x1920, 30fps)
- Public web copies for `/promo` page: `public/promo/brag-16x9.mp4`, `public/promo/brag-9x16.mp4`, `public/promo/brag-poster.jpg`
- Duration: 22.0 seconds

## Source Material
- Project root: `c:\Users\Temur\Desktop\Proweb Student\my_projects\23_SaaS_Service_Repititor\Proj`
- Primary files read: `src/app/page.tsx`, `src/app/globals.css`, `src/app/layout.tsx`, `src/data/russianCurriculum.ts`, `src/components/ProPracticeStudio.tsx`, `src/components/PricingModalAndSection.tsx`, `src/components/RagArchiveExplorer.tsx`
- Product name: **Слово.AI**
- Tagline / strongest claim: «Персональный AI-репетитор по русскому языку на базе gemini-3.5-flash-lite и векторной базы знаний RAG»
- Key UI or visual moment to recreate:
  - Верхняя панель с логотипом «Ъ Слово.AI» и таймером `Осталось: 10:00 • Сброс в 12:00 (полдень)`
  - 3 карточки этапов (`Начальный этап A1–A2`, `Продвинутый этап B1–B2`, `Этап Эксперт C1–C2`)
  - Тренажёр «Грамматика и правописание» + «Векторная база знаний RAG (gemini-embedding-001)»
  - Студия PRO: «Проверка произношения», «Speaking», «Listening (0.8x / 1.0x / 1.2x)», «Глубокий разбор ошибок» и оплата через Stripe ($19/мес)
- Copy that must appear verbatim:
  - `Слово.AI`
  - `gemini-3.5-flash-lite • Векторный RAG`
  - `10 минут практики в день • Сброс в 12:00`
  - `5 уроков бесплатно • Квизы и задачи • Грамматика и правописание`
  - `Преподава́тель позвони́т нам в сре́ду, что́бы подписа́ть догово́р`
  - `Проверка произношения • Speaking • Listening • Разбор ошибок • ∞ Безлимит`

## Creative Direction
- Tone preset: `app-store` / `polished`
- Creative direction: Премиальный продуктовый ролик на русском языке с каллиграфическими заголовками Great Vibes и моноширинным интерфейсом Geist Mono.
- Hook: Исправление частых ошибок (`зво́нит → звони́т`, `оплатить за курс → оплати́ть подпи́ску`) за первые 2.5 секунды.
- Outro / punchline: «Слово.AI — Говорите и пишите по-русски безупречно • project-saas-rep-1.vercel.app».

## Visual Identity
- Background Dark: `#2E3604`
- Background Light: `#D8D2CF`
- Secondary Olive: `#4E5E07`
- Accent Amber Gold: `#E19D29`
- Muted Taupe: `#8D8179`
- Display font: `Great Vibes`
- Body font: `Geist Mono`

## Storyboard
1. **Scene 1 — Орфоэпический хук и бренд** — 4.0s (0.0s–4.0s) — Исправление «зво́нит → звони́т», логотип «Ъ Слово.AI».
2. **Scene 2 — 3 этапа A1–C2 и тариф Free (Сброс в 12:00)** — 5.5s (4.0s–9.5s) — Начальный (A1–A2), Продвинутый (B1–B2), Эксперт (C1–C2), 5 бесплатных уроков, таймер 10 минут.
3. **Scene 3 — AI-Репетитор, Грамматика и Векторный RAG** — 6.0s (9.5s–15.5s) — Проверка орфографии на `gemini-3.5-flash-lite` + поиск по 27 чанкам RAG (`gemini-embedding-001`).
4. **Scene 4 — PRO Студия и Stripe Checkout** — 4.0s (15.5s–19.5s) — Произношение (96%), Speaking, Listening, Разбор ошибок, безлимит и Stripe Pro ($19/мес).
5. **Scene 5 — Финальный пэкшот** — 2.5s (19.5s–22.0s) — Логотип «Ъ Слово.AI», стек и ссылка `project-saas-rep-1.vercel.app`.

## Audio
- Audio role: Rитмичная музыкальная подложка + русская голосовая озвучка (`voiceover.wav`) + точечные UI SFX.
- Music: `happy-beats-business-moves-vol-1-by-ende-dot-app.mp3` (ducked at `0.16` under narration).
- SFX files copied into `brag-output/composition/assets/sfx/`:
  - `interface/switch_002.ogg`
  - `impact/impactSoft_medium_001.ogg`
  - `casino/card-place-1.ogg`, `casino/card-place-2.ogg`, `casino/card-place-3.ogg`
  - `interface/click_002.ogg`
  - `interface/bong_001.ogg`
  - `impact/impactBell_heavy_000.ogg`
