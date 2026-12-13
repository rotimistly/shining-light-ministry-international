import './globals.css';
export const viewport={width:'device-width',initialScale:1};
export const metadata={title:'Private Ministry Admin | Shining Light Power Ministry',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
