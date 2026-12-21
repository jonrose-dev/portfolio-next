import { useCallback, useEffect, useState } from 'react';
import { terminalLines } from '../terminalEmulator.utils';
import { TerminalPrompt } from '../terminal-prompt';
import { TerminalResults } from '../terminal-results';
import { Text } from '../../';

type TerminalLineProps = {
  incrementActiveLine?: () => void;
  isActive: boolean;
} & typeof terminalLines[number];

export const TerminalLine = ({
  path,
  input,
  results,
  isActive,
  incrementActiveLine,
}: TerminalLineProps) => {
  const [inputToRender, setInputToRender] = useState('');
  const [showResults, setShowResults] = useState(false);

  const typeLine = useCallback(() => {
    const randomVariability = Math.random() * 200 + 150;
    const interval = setInterval(() => {
      setInputToRender((current: string) => {
        if (current !== input) {
          return input.slice(0, current.length + 1);
        }
        clearInterval(interval);
        return current;
      });
    }, randomVariability);
    return interval;
  }, [input]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    // Delay start
    const timeout = setTimeout(() => {
      interval = typeLine();
    }, 1500);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [typeLine]);

  useEffect(() => {
    if (inputToRender === input) {
      incrementActiveLine?.();
      setShowResults(true);
    }
  }, [inputToRender, input, incrementActiveLine]);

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
