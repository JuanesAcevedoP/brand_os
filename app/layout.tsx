import type {Metadata} from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Brand OS | Integrated Systems',
  description: 'Professional landing page for Brand OS featuring team nodes and performance console.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
