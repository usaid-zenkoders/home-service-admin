'use client';

import { useTheme } from 'next-themes';
import { Toaster as Sonner, ToasterProps } from 'sonner';

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className='toaster group'
      position='top-center'
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--primary)',
          '--normal-border': 'var(--primary-80)',
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
