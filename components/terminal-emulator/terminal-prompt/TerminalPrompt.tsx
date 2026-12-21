import { ReactNode } from 'react';
import { Text } from '../../text';

type TerminalPromptProps = {
  children: ReactNode;
  path: string;
};

const className = {
  arrow: 'w-0 h-0 border-t-10 border-solid border-transparent border-b-10 border-l-12',
};

export const TerminalPrompt = ({ children, path }: TerminalPromptProps) => (
  <div className="flex">
    <span className="flex w-fit bg-blue">
      <div className={`border-l-black ${className.arrow}`} />
      <Text>&nbsp;{path}</Text>
      <div className={`bg-black ${className.arrow} border-l-blue`} />
    </span>
    {children}
  </div>
);
