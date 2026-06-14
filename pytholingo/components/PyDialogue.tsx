import React, { useEffect, useRef, useState } from "react";
import TypewriterText from "@/components/TypewriterText";
import { MessageSquareTextIcon, ArrowRightIcon } from "lucide-react";
import Markdown from "react-markdown";
import Image from "next/image";
import Link from "next/link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import type { StepType, StoryHelper } from "@/levels";
import { CHARACTER_AVATARS } from "@/lib/characters";

const HELPER_AVATAR: Record<StoryHelper, { src: string; name: string }> = {
  professor: {
    src: CHARACTER_AVATARS.professor.src,
    name: CHARACTER_AVATARS.professor.name,
  },
  pelageechka: {
    src: CHARACTER_AVATARS.pelageechka.src,
    name: CHARACTER_AVATARS.pelageechka.name,
  },
  none: {
    src: CHARACTER_AVATARS.system.src,
    name: CHARACTER_AVATARS.system.name,
  },
};

interface DialogueStep {
  text: string;
}

interface Dialogue {
  steps: DialogueStep[];
}

interface PyDialogueProps {
  text: string;
  dialogue?: Dialogue;
  stepIndex: number;
  stepType?: StepType;
  helper?: StoryHelper;
  onDialogueDone?: () => void;
  continueHref?: string;
  onContinue?: () => void;
  reactionMessage?: string;
  continueLabel?: string;
}

const PyDialogue: React.FC<PyDialogueProps> = ({
  text,
  dialogue,
  stepIndex,
  stepType = "narration",
  helper = "professor",
  onDialogueDone,
  continueHref = "/lessons",
  onContinue,
  reactionMessage,
  continueLabel = "Продолжить",
}) => {
  const avatar = HELPER_AVATAR[helper];
  const dialogueRef = useRef<HTMLDivElement>(null);
  const [isTypingDone, setIsTypingDone] = useState(false);
  const showDoneButton = stepType === "complete";

  useEffect(() => {
    if (dialogueRef.current) {
      dialogueRef.current.scrollTop = dialogueRef.current.scrollHeight;
    }
    setIsTypingDone(false);
  }, [text]);

  return (
    <div
      className="absolute bottom-0 left-0 right-0 flex h-60 items-center overflow-y-auto bg-zinc-900 px-4"
      ref={dialogueRef}
    >
      <div className="relative h-16 w-16 flex-shrink-0">
        <div
          className={`overflow-hidden rounded-full border-2 ${
            helper === "pelageechka"
              ? "border-pink-400"
              : helper === "none"
                ? "border-zinc-600 grayscale"
                : "border-amber-400"
          }`}
        >
          <Image
            src={avatar.src}
            alt={avatar.name}
            width={64}
            height={64}
            className="pixel-avatar h-full w-full object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col p-4 text-xl text-white">
        <p className="mb-1 text-sm text-lab-sky">{avatar.name}</p>
        {reactionMessage && (
          <p className="mb-2 text-sm italic text-orange-300">
            {reactionMessage}
          </p>
        )}
        <TypewriterText
          text={text}
          onComplete={() => {
            setIsTypingDone(true);
            if (!showDoneButton && stepType === "narration") {
              onDialogueDone?.();
            }
          }}
        />
        {showDoneButton && isTypingDone && (
          <Link href={continueHref} onClick={() => onContinue?.()}>
            <Button className="mt-4 px-6 py-4 text-lg">
              {continueLabel}
              <ArrowRightIcon />
            </Button>
          </Link>
        )}
      </div>
      {stepIndex > 0 && (
        <div className="absolute bottom-2 right-2">
          <Popover>
            <PopoverTrigger asChild>
              <div className="cursor-pointer rounded-lg bg-zinc-800 p-2 hover:bg-zinc-700">
                <MessageSquareTextIcon className="h-4 w-4 text-white" />
              </div>
            </PopoverTrigger>
            <PopoverContent className="max-h-96 w-80 overflow-y-auto bg-zinc-900 shadow-zl">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="text-xl leading-none">История чата</h4>
                  <div className="space-y-2">
                    {dialogue?.steps
                      .slice(0, stepIndex + 1)
                      .map((step, index) => (
                        <div className="py-1" key={index}>
                          <div className="overflow-hidden rounded">
                            <p className="border-l-2 border-zinc-700 bg-black/20 p-0.5 pl-2 text-sm">
                              <Markdown>{step.text}</Markdown>
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      )}
    </div>
  );
};

export default PyDialogue;
