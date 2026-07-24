import React from 'react';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  React.useEffect(() => {
    router.replace('/splash');
  }, [router]);

  return null;
}