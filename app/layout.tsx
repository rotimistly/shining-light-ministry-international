import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Shining Light Power Ministry International | Agbarho', description: 'Welcome home — where light shines. Shining Light Power Ministry International, Agbarho, Delta State.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
