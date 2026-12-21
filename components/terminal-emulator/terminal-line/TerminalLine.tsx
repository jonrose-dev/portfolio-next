'use client';

import { useEffect, useState } from 'react';
import { terminalLines } from '../terminalEmulator.utils';
import { TerminalPrompt } from '../terminal-prompt';
import { TerminalResults } from '../terminal-results';
import { Text } from '../../';

type TerminalLineProps = {
  incrementActiveLine?: () => void;
  isActive: boolean;
} & (typeof terminalLines)[number];

export const TerminalLine = ({
  path,
  input,
  results,
  isActive,
  incrementActiveLine,
}: TerminalLineProps) => {
  const [inputToRender, setInputToRender] = useState('');
  const showResults = inputToRender === input;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    // Delay start, then type one character at a time
    const timeout = setTimeout(() => {
      const randomVariability = Math.random() * 200 + 150;
      interval = setInterval(() => {
        setInputToRender((current: string) => {
          if (current !== input) {
            return input.slice(0, current.length + 1);
          }
          clearInterval(interval);
          return current;
        });
      }, randomVariability);
    }, 1500);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [input]);

  useEffect(() => {
    if (showResults) {
      incrementActiveLine?.();
    }
  }, [showResults, incrementActiveLine]);

  return (
    <div>
      <TerminalPrompt path={path}>
        <Text className="text-green">
          &nbsp;{inputToRender}
          {isActive && (
            <Text as="span" className="animate-[blink_1s_infinite]">
              |
            </Text>
          )}
        </Text>
      </TerminalPrompt>
      {showResults && <TerminalResults results={results} />}
    </div>
  );
};
