import { Text } from '../text';

const commits = [
  { title: 'Public launch', date: 'September 30, 2026' },
  { title: 'First customers', date: 'June 30, 2026' },
  { title: 'Promoted to VP of Engineering', date: 'February 2026' },
];

const className = {
  commit: 'relative pl-[76px] min-h-[92px]',
  dot: 'absolute top-0 w-5 h-5 rounded-full',
  line: 'absolute left-2 w-1 bg-[#0067b1]',
  date: 'text-[#42566f]',
};

export const GitLog = () => (
  <div>
    <Text as="h3" className="mb-6">
      git log --graph
    </Text>
    <ol className="list-none p-0 m-0">
      {commits.map(({ title, date }, index) => (
        <li key={title} className={className.commit}>
          <div
            className={`${className.line} bottom-0 ${index ? 'top-0' : 'top-2'}`}
            aria-hidden="true"
          />
          <div className={`${className.dot} left-0 bg-[#0067b1]`} aria-hidden="true" />
          <Text className="font-bold">{title}</Text>
          <Text className={className.date}>{date}</Text>
        </li>
      ))}
      <li className={`${className.commit} pb-6`}>
        <div className={`${className.line} top-0 bottom-0`} aria-hidden="true" />
        <svg
          className="absolute left-0 top-[10px] w-[60px] h-full"
          viewBox="0 0 60 92"
          preserveAspectRatio="none"
          fill="none"
          stroke="#e8702a"
          strokeWidth="4"
          aria-hidden="true"
        >
          <path d="M10 0 C10 46 44 34 44 92" vectorEffect="non-scaling-stroke" />
        </svg>
        <div
          className={`${className.dot} left-0 bg-[rgb(248,248,250)] border-4 border-[#0067b1]`}
          aria-hidden="true"
        />
        <Text className="font-bold">Merge center into american-express</Text>
        <Text className={className.date}>April 2025, as Director of Engineering</Text>
      </li>
      <li className="relative pl-[76px] min-h-[56px]">
        <div className={`${className.line} top-0 bottom-0`} aria-hidden="true" />
        <div className={`${className.dot} left-[34px] bg-[#e8702a]`} aria-hidden="true" />
        <Text className="font-bold">Senior Director at Center</Text>
        <Text className={className.date}>May 2023</Text>
      </li>
    </ol>
  </div>
);
