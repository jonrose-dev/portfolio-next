import { Image } from '../../image';
import { Text } from '../../text';
import type { CommandOutput } from '../terminalEmulator.utils';

export const TerminalResults = ({ results, message, image }: CommandOutput) => (
  <>
    <div className="grid grid-cols-[auto_auto] sm:grid-cols-4">
      {results.map((result) => (
        <Text key={result}>{result}</Text>
      ))}
    </div>
    {message && <Text>{message}</Text>}
    {image && <Image {...image} alt={image.alt} />}
  </>
);
