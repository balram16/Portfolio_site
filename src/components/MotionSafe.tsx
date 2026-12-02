'use client';

import React from 'react';
import { AnimatePresence, AnimatePresenceProps } from 'framer-motion';

export const SafeAnimatePresence =
  AnimatePresence as unknown as React.FC<React.PropsWithChildren<AnimatePresenceProps>>;
