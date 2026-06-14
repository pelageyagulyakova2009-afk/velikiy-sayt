import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/loading-spinner";
import { motion } from "framer-motion";

const CodeEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
});

const CodeEditorSection = ({
  code,
  onCodeChange,
  onRunCode,
  isEditorLoading,
  isDisabled,
  failureMessage,
  currentStep,
  isRunning,
}) => {
  useEffect(() => {
    if (currentStep?.codeImport) {
      onCodeChange((prevCode) => {
        return prevCode
          ? `${prevCode}\n${currentStep.codeImport}`
          : currentStep.codeImport;
      });
    }
  }, [currentStep, onCodeChange]);

  return (
    <div className="flex flex-col space-y-4">
      <Card className="border-zinc-700 bg-zinc-800/50">
        <CardContent className="relative min-h-[200px] pt-6">
          {isEditorLoading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-800/50">
              <LoadingSpinner />
            </div>
          ) : null}
          <CodeEditor
            className="overflow-hidden rounded-md"
            height="350px"
            defaultLanguage="python"
            theme="vs-dark"
            value={code}
            onChange={onCodeChange}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              scrollBeyondLastLine: false,
            }}
          />
        </CardContent>
      </Card>

      <motion.div whileTap={!isDisabled && !isRunning ? { scale: 0.98 } : {}}>
        <Button
          className={`w-full py-6 text-lg font-semibold disabled:opacity-50 ${
            isRunning
              ? "animate-pulse bg-lab-sky"
              : "bg-lab-sky hover:bg-sky-400"
          }`}
          onClick={onRunCode}
          disabled={isDisabled || isRunning}
        >
          {isRunning ? (
            <span className="flex items-center gap-2">
              <LoadingSpinner /> Выполняется...
            </span>
          ) : (
            "Запустить"
          )}
        </Button>
      </motion.div>

      {failureMessage ? (
        <p className="text-sm text-orange-400">{failureMessage}</p>
      ) : null}
    </div>
  );
};

export default CodeEditorSection;
