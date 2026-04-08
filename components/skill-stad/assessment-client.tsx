"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Timer } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const DURATION_SEC = 10 * 60;

const SAMPLE_QUESTIONS = [
  {
    id: "q1",
    prompt: "What best describes `let` in JavaScript?",
    options: [
      { value: "a", label: "Function-scoped only" },
      { value: "b", label: "Block-scoped, reassignable" },
      { value: "c", label: "Immutable binding" },
    ],
    correct: "b",
  },
  {
    id: "q2",
    prompt: "Which value is falsy in JavaScript?",
    options: [
      { value: "a", label: "\"0\"" },
      { value: "b", label: "[]" },
      { value: "c", label: "0" },
    ],
    correct: "c",
  },
];

type Props = {
  courseTitle: string;
  lessonTitle: string;
  backHref: string;
  certificateHintHref: string;
};

export function AssessmentClient({
  courseTitle,
  lessonTitle,
  backHref,
  certificateHintHref,
}: Props) {
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SEC);
  const [expired, setExpired] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted || expired) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          setExpired(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [submitted, expired]);

  const scorePercent = useMemo(() => {
    if (!submitted) return null;
    let correct = 0;
    for (const q of SAMPLE_QUESTIONS) {
      if (answers[q.id] === q.correct) correct += 1;
    }
    return Math.round((correct / SAMPLE_QUESTIONS.length) * 100);
  }, [submitted, answers]);

  const passed = scorePercent != null && scorePercent >= 80;
  const failedLate = expired && !submitted;

  function formatTime(total: number) {
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted-foreground mb-1 text-sm">{courseTitle}</p>
        <h1 className="font-heading text-foreground text-2xl font-semibold tracking-tight">
          Assessment: {lessonTitle}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
          Timed test — late submission cannot pass. You need at least 80% to
          unlock the next lesson and count toward your certificate.
        </p>
      </div>

      <div
        className="bg-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-4 py-3"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
          <Timer className="size-4 shrink-0" aria-hidden />
          Time remaining
        </span>
        <span
          className="font-mono text-lg font-semibold tabular-nums"
          aria-label={`${Math.floor(secondsLeft / 60)} minutes and ${secondsLeft % 60} seconds remaining`}
        >
          {formatTime(secondsLeft)}
        </span>
      </div>

      {failedLate ? (
        <Alert variant="default" className="border-destructive/40 bg-destructive/5">
          <AlertCircle className="size-4" />
          <AlertTitle>Time is up</AlertTitle>
          <AlertDescription>
            Submissions after the deadline are not accepted. Return to the
            lesson and start again when you are ready.
          </AlertDescription>
        </Alert>
      ) : null}

      {submitted && scorePercent != null ? (
        <Alert
          className={
            passed
              ? "border-primary/30 bg-primary/5"
              : "border-warm/40 bg-warm/5"
          }
        >
          {passed ? (
            <CheckCircle2 className="text-primary size-4" />
          ) : (
            <AlertCircle className="text-warm size-4" />
          )}
          <AlertTitle>
            {passed ? "Passed" : "Below passing threshold"}
          </AlertTitle>
          <AlertDescription className="space-y-2">
            <p>
              Score: <strong>{scorePercent}%</strong> (required: 80%).
            </p>
            {passed ? (
              <p>
                This lesson is complete. See{" "}
                <Link
                  href={certificateHintHref}
                  className="text-primary font-medium underline-offset-4 hover:underline"
                >
                  certificates
                </Link>{" "}
                for program completion status.
              </p>
            ) : (
              <p>Review the material and retake the assessment when prepared.</p>
            )}
          </AlertDescription>
        </Alert>
      ) : null}

      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          if (expired && !submitted) return;
          setSubmitted(true);
        }}
      >
        {SAMPLE_QUESTIONS.map((q, index) => (
          <Card key={q.id}>
            <CardHeader>
              <CardTitle className="text-base leading-snug">
                {index + 1}. {q.prompt}
              </CardTitle>
              <CardDescription className="sr-only">
                Choose one answer for question {index + 1}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={answers[q.id] ?? ""}
                onValueChange={(v) =>
                  setAnswers((prev) => ({ ...prev, [q.id]: v }))
                }
                disabled={submitted || expired}
                className="gap-3"
                aria-label={`Question ${index + 1}`}
              >
                {q.options.map((opt) => (
                  <div
                    key={opt.value}
                    className="border-border has-focus-visible:ring-ring flex items-center gap-3 rounded-xl border p-3 has-focus-visible:ring-2"
                  >
                    <RadioGroupItem value={opt.value} id={`${q.id}-${opt.value}`} />
                    <Label
                      htmlFor={`${q.id}-${opt.value}`}
                      className="cursor-pointer font-normal leading-snug"
                    >
                      {opt.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        ))}

        <div className="flex flex-wrap gap-3">
          <Button
            type="submit"
            disabled={submitted || expired}
            className="min-h-10 min-w-32"
          >
            Submit answers
          </Button>
          <Button variant="outline" render={<Link href={backHref} />}>
            Back to lesson
          </Button>
        </div>
      </form>
    </div>
  );
}
