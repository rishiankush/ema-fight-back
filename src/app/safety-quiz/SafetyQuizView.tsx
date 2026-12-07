"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { completeStreetSafetyQuiz } from "@/app/actions/streetSafetyQuiz";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import {
  streetSafetyQuiz,
  type QuizOption,
} from "@/content/streetSafetyQuiz";
import { phoneHref, site, whatsappHref } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

const inputClass =
  "mt-1 w-full rounded-sm border border-line bg-paper px-3 py-3 text-base text-ink outline-none focus:border-orange";

type Phase = "intro" | "quiz" | "results";

export function SafetyQuizView() {
  const questions = streetSafetyQuiz.questions;
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState<Partial<Record<number, QuizOption["id"]>>>({});
  const [score, setScore] = useState<{ correct: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const current = questions[index];
  const progress = useMemo(() => Math.round(((index + (phase === "results" ? 1 : 0)) / questions.length) * 100), [index, phase, questions.length]);

  function startQuiz() {
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, ""))) {
      setError("Please enter a valid 10-digit Indian mobile / WhatsApp number.");
      return;
    }
    trackEvent("safety_quiz_start", { source: "street_safety" });
    setPhase("quiz");
    setIndex(0);
  }

  function choose(optionId: QuizOption["id"]) {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: optionId }));
  }

  async function finishQuiz(finalAnswers: Record<number, QuizOption["id"]>) {
    setPending(true);
    setError(null);
    const result = await completeStreetSafetyQuiz({
      name,
      phone,
      email: email || undefined,
      answers: finalAnswers,
    });
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    trackEvent("generate_lead", { form_kind: "street_safety_quiz", score: `${result.correct}/${result.total}` });
    setScore({ correct: result.correct, total: result.total });
    setPhase("results");
  }

  async function goNext() {
    if (!current) return;
    if (!answers[current.id]) {
      setError("Please choose an answer to continue.");
      return;
    }
    setError(null);
    if (index < questions.length - 1) {
      setIndex((value) => value + 1);
      return;
    }
    await finishQuiz(answers as Record<number, QuizOption["id"]>);
  }

  return (
    <>
      <PageHero
        eyebrow="Lead program"
        title={streetSafetyQuiz.title}
        description={streetSafetyQuiz.intro}
        primary={{ href: "#quiz", label: "Take the quiz" }}
        secondary={{ href: "/programs/women", label: "Women’s safety program" }}
        image="/assets/programs/poster-2.jpg"
      />

      <Section id="quiz" title={phase === "results" ? "Your results" : "Take the quiz"}>
        {phase !== "results" ? (
          <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full bg-red transition-all" style={{ width: `${phase === "intro" ? 0 : Math.max(progress, 8)}%` }} />
          </div>
        ) : null}

        {phase === "intro" ? (
          <div className="max-w-xl space-y-4 border border-line bg-paper p-6">
            <p className="text-sm leading-7 text-muted">
              Share your details to start. After the quiz you’ll see the answer sheet, and our team can follow up about a women’s safety workshop if you’d like one.
            </p>
            <label className="block text-sm font-semibold">
              Full name
              <input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
            </label>
            <label className="block text-sm font-semibold">
              Mobile / WhatsApp
              <input
                className={inputClass}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                inputMode="tel"
                autoComplete="tel"
              />
            </label>
            <label className="block text-sm font-semibold">
              Email <span className="font-normal text-muted">(optional)</span>
              <input
                className={inputClass}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
            </label>
            {error ? <p className="text-sm font-semibold text-red">{error}</p> : null}
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex items-center justify-center rounded-sm bg-red px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white hover:bg-red-dark"
            >
              Start quiz
            </button>
          </div>
        ) : null}

        {phase === "quiz" && current ? (
          <div className="max-w-2xl border border-line bg-paper p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              Question {index + 1} of {questions.length}
            </p>
            <h2 className="mt-3 font-display text-2xl uppercase leading-snug">{current.prompt}</h2>
            <div className="mt-6 space-y-3">
              {current.options.map((option) => {
                const selected = answers[current.id] === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => choose(option.id)}
                    className={`flex w-full items-start gap-3 rounded-sm border-2 px-4 py-3 text-left text-sm leading-6 transition ${
                      selected
                        ? "border-red bg-red/[0.06] text-ink"
                        : "border-line hover:border-red/50"
                    }`}
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold uppercase">
                      {option.id}
                    </span>
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
            {error ? <p className="mt-4 text-sm font-semibold text-red">{error}</p> : null}
            <div className="mt-6 flex flex-wrap gap-3">
              {index > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setIndex((value) => value - 1);
                  }}
                  className="rounded-sm border border-line px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em]"
                >
                  Back
                </button>
              ) : null}
              <button
                type="button"
                disabled={pending}
                onClick={() => void goNext()}
                className="rounded-sm bg-red px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white hover:bg-red-dark disabled:opacity-60"
              >
                {pending ? "Saving…" : index === questions.length - 1 ? "See results" : "Next"}
              </button>
            </div>
          </div>
        ) : null}

        {phase === "results" && score ? (
          <div className="space-y-8">
            <div className="max-w-2xl border border-line bg-paper p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">Score</p>
              <p className="mt-2 font-display text-4xl uppercase text-red">
                {score.correct}/{score.total}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                {score.correct >= 8
                  ? "Strong awareness. Keep practising these habits and share them with friends and family."
                  : score.correct >= 5
                    ? "Good start. Review the answer sheet below — small daily habits make a big difference."
                    : "This quiz is practice, not a test. Use the answer sheet below and consider a women’s safety workshop."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/programs/women">Women’s safety program</Button>
                <Button href="/book" variant="ghost">
                  Book a workshop
                </Button>
                <a
                  href={whatsappHref}
                  className="inline-flex items-center justify-center rounded-sm border border-line px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em]"
                >
                  WhatsApp us
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-2xl uppercase">Answer sheet</h3>
              {questions.map((question) => {
                const chosen = answers[question.id];
                const correctOption = question.options.find((option) => option.id === question.answer);
                const chosenOption = question.options.find((option) => option.id === chosen);
                const isCorrect = chosen === question.answer;
                return (
                  <article key={question.id} className="border border-line bg-paper p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Question {question.id} · {isCorrect ? "Correct" : "Review"}
                    </p>
                    <h4 className="mt-2 font-display text-xl uppercase leading-snug">{question.prompt}</h4>
                    <p className="mt-3 text-sm leading-7">
                      <strong className="text-red">Correct:</strong> {correctOption?.id.toUpperCase()}) {correctOption?.label}
                    </p>
                    {!isCorrect ? (
                      <p className="mt-1 text-sm leading-7 text-muted">
                        Your answer: {chosenOption?.id.toUpperCase()}) {chosenOption?.label}
                      </p>
                    ) : null}
                  </article>
                );
              })}
            </div>

            <p className="text-sm text-muted">
              Prefer to talk? Call{" "}
              <a className="font-semibold text-red underline underline-offset-4" href={phoneHref}>
                {site.phoneDisplay}
              </a>{" "}
              or browse the{" "}
              <Link className="font-semibold text-red underline underline-offset-4" href="/resources">
                safety library
              </Link>
              .
            </p>
          </div>
        ) : null}
      </Section>

      <CtaBanner
        title="Need a women’s safety workshop?"
        body="Bring practical street safety and self-defense training to your college, company, society, or community group."
        primary={{ href: "/book", labelKey: "program.requestWorkshop" }}
        secondary={{ href: "/programs/women", labelKey: "nav.women" }}
      />
    </>
  );
}
