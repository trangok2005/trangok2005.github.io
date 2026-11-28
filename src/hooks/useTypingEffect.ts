import { useEffect, useState } from 'react';

export function useTypingEffect(phrases: readonly string[], enabled: boolean) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState(enabled ? '' : (phrases[0] ?? ''));
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const phrase = phrases[phraseIndex] ?? '';

    if (!deleting && text === phrase) {
      const timeout = window.setTimeout(() => setDeleting(true), 1700);
      return () => window.clearTimeout(timeout);
    }

    if (deleting && text === '') {
      const timeout = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
      }, 320);
      return () => window.clearTimeout(timeout);
    }

    const nextText = deleting ? phrase.slice(0, text.length - 1) : phrase.slice(0, text.length + 1);
    const timeout = window.setTimeout(() => setText(nextText), deleting ? 32 : 72);
    return () => window.clearTimeout(timeout);
  }, [text, deleting, phraseIndex, phrases, enabled]);

  return enabled ? text : (phrases[0] ?? '');
}
