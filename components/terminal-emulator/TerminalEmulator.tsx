'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Text } from '../text';
import { TerminalLine } from './terminal-line';
import { TerminalPrompt } from './terminal-prompt';
import { TerminalResults } from './terminal-results';
import { HOME_PATH, runCommand, suggestions, terminalLines } from './terminalEmulator.utils';
import type { CommandLine } from './terminalEmulator.utils';

const className = {
  btns: ({ color }: { color: string }) => `${color} rounded-full w-[10px]`,
  suggestion:
    'min-h-[44px] px-4 border border-[#6b6b6b] rounded-md text-white cursor-pointer hover:bg-[#4a4a4a]',
};

export const TerminalEmulator = () => {
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [isSkipped, setIsSkipped] = useState(false);
  const [path, setPath] = useState(HOME_PATH);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<CommandLine[]>([]);
  const [isCleared, setIsCleared] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isIntroDone = isSkipped || currentLineIdx === terminalLines.length;

  const incrementActiveLine = () => {
    setCurrentLineIdx((currentLineIdx) => currentLineIdx + 1);
  };

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight });
  }, [currentLineIdx, history]);

  useEffect(() => {
    if (currentLineIdx !== terminalLines.length) return;
    // Don't take the keyboard from someone who has moved on to another part of the page
    const isInView = (outputRef.current?.getBoundingClientRect().bottom ?? 0) > 0;
    if (isInView && document.activeElement === document.body) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [currentLineIdx]);

  // Stops the typed intro and hands over the prompt from wherever it got to
  const skipIntro = () => {
    if (isIntroDone) return path;
    const currentPath = terminalLines[currentLineIdx].path;
    setIsSkipped(true);
    setPath(currentPath);
    return currentPath;
  };

  const submitCommand = (input: string) => {
    const currentPath = skipIntro();
    setValue('');
    if (input.trim() === 'clear') {
      setIsCleared(true);
      setHistory([]);
      return;
    }
    const { nextPath, ...output } = runCommand(input, currentPath);
    setPath(nextPath);
    setHistory((history) => [...history, { path: currentPath, input, ...output }]);
  };

  const onTerminalClick = () => {
    // Leave the focus alone when text is being selected
    if (window.getSelection()?.toString()) return;
    // The input has to be rendered before it can be focused
    flushSync(() => {
      skipIntro();
    });
    inputRef.current?.focus({ preventScroll: true });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitCommand(value);
  };

  return (
    <section
      className="flex flex-col w-[90vw] max-w-4xl bg-black px-3 py-2 h-[640px] sm:h-[500px] rounded-md shadow-emulator"
      aria-label="Interactive terminal"
    >
      <div className="flex flex-none gap-x-1 h-[10px]" aria-hidden="true">
        <div className={className.btns({ color: 'bg-stop' })} />
        <div className={className.btns({ color: 'bg-slow' })} />
        <div className={className.btns({ color: 'bg-go' })} />
      </div>
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- mouse shortcut to focus the input; keyboard users reach the input and buttons directly */}
      <div
        className="flex-1 min-h-0 overflow-y-auto mt-5 text-white cursor-text [color-scheme:dark]"
        ref={outputRef}
        onClick={onTerminalClick}
      >
        <div role="log" aria-live="polite" aria-atomic="false">
          {!isCleared &&
            terminalLines.map(({ input, path, results }, index) => {
              if (currentLineIdx < index) return null;

              const isActive = currentLineIdx === index;
              if (isActive && isSkipped) return null;

              return (
                <TerminalLine
                  key={input + index}
                  input={input}
                  path={path}
                  results={results}
                  incrementActiveLine={incrementActiveLine}
                  isActive={isActive}
                />
              );
            })}
          {history.map(({ input, path, ...output }, index) => (
            <div key={input + index}>
              <TerminalPrompt path={path}>
                <Text className="text-green">&nbsp;{input}</Text>
              </TerminalPrompt>
              <TerminalResults {...output} />
            </div>
          ))}
        </div>
        {isIntroDone && (
          <form onSubmit={onSubmit}>
            <TerminalPrompt path={path}>
              <Text className="text-green">&nbsp;</Text>
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="peer block w-full h-5 p-0 bg-transparent font-body text-base leading-5 text-green placeholder:text-[#b4b4b4] outline-none"
                  placeholder="type here or pick below"
                  aria-label="Type a command"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
                {!value && (
                  <Text
                    as="span"
                    className="absolute top-0 -left-[1ch] text-green peer-focus:hidden animate-[blink_1s_infinite]"
                  >
                    |
                  </Text>
                )}
              </div>
            </TerminalPrompt>
          </form>
        )}
      </div>
      <div className="grid grid-cols-2 sm:flex flex-none gap-2 -mx-3 mt-3 px-3 pt-3 pb-1 border-t border-[#454545]">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            className={className.suggestion}
            onClick={() => submitCommand(suggestion)}
          >
            <Text as="span">{suggestion}</Text>
          </button>
        ))}
      </div>
    </section>
  );
};
