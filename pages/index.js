import dynamic from 'next/dynamic';
const FaucetApp = dynamic(() => import('../components/FaucetApp'), { ssr: false });

export default function Home() {
  return <FaucetApp />;
}