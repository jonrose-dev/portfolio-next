import { Html, Head, Main, NextScript } from 'next/document';

const MyDocument = () => (
  <Html lang="en" className="motion-safe:scroll-smooth">
    <Head>
      <meta name="description" content="Jon Rose - Vice President of Engineering at American Express. A player-coach engineering leader who builds teams, grows leaders, and still ships production code." />
      <link rel="icon" type="image/png" href="images/JR.png" />
    </Head>
    <body>
      <Main />
      <NextScript />
    </body>
  </Html>
);

export default MyDocument;
