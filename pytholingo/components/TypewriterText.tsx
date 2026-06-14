import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

interface TypewriterTextProps {
  text: string;
  onComplete?: () => void;
  skip?: boolean;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  onComplete,
  skip = false,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const isSpeakingRef = useRef(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const isTesting = process.env.NEXT_PUBLIC_TESTING === "true";

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    setDisplayedText("");
    setCurrentIndex(0);
    completedRef.current = false;
  }, [text]);

  useEffect(() => {
    if (!skip || completedRef.current) return;
    setDisplayedText(text);
    setCurrentIndex(text.length);
    isSpeakingRef.current = false;
    completedRef.current = true;
    onCompleteRef.current?.();
  }, [skip, text]);

  useEffect(() => {
    if (skip) return;
    if (text && currentIndex < text.length) {
      isSpeakingRef.current = true;
      const timer = setTimeout(
        () => {
          setDisplayedText((prev) => prev + text[currentIndex]);
          setCurrentIndex((prev) => prev + 1);
        },
        text[currentIndex - 1]?.match(/[.!?]/)
          ? isTesting
            ? 100
            : 400
          : isTesting
          ? 5
          : 25
      );
      return () => clearTimeout(timer);
    } else if (!completedRef.current) {
      isSpeakingRef.current = false;
      completedRef.current = true;
      onCompleteRef.current?.();
    }
  }, [currentIndex, text, isTesting, skip]);

  return (
    <ReactMarkdown
      components={{
        // Avoid invalid <p> inside parent <p> (e.g. CutscenePlayer dialogue)
        p: ({ children }) => (
          <span className="block whitespace-pre-wrap">{children}</span>
        ),
      }}
    >
      {displayedText}
    </ReactMarkdown>
  );
};

export default TypewriterText;
