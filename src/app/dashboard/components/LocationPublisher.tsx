'use client';

import { usePublishLocation } from '@/hooks/usePublishLocation';
import { useAuth } from '@/contexts/AuthContext';

export default function LocationPublisher() {
  const { user } = useAuth();
  usePublishLocation(user);
  return null;
}
