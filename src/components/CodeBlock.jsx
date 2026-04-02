import { useState } from 'react';
import { Box, ActionIcon, Tooltip, Text } from '@mantine/core';
import { IconCopy, IconCheck } from '@tabler/icons-react';

export function CodeBlock({ code, lang }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Box pos="relative" my="sm">
      <Box
        style={{
          background: '#1a1b1e',
          border: '1px solid #2c2e33',
          borderRadius: 8,
          padding: '12px 16px',
          paddingRight: 44,
          fontFamily: 'monospace',
          fontSize: 13,
          lineHeight: 1.6,
          overflowX: 'auto',
          whiteSpace: 'pre',
          color: '#c1c2c5',
        }}
      >
        {lang && (
          <Text
            size="xs"
            c="dimmed"
            style={{ marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1, fontSize: 10 }}
          >
            {lang}
          </Text>
        )}
        {code}
      </Box>
      <Tooltip label={copied ? 'Copied!' : 'Copy'} position="left">
        <ActionIcon
          pos="absolute"
          top={8}
          right={8}
          size="sm"
          variant="subtle"
          color={copied ? 'teal' : 'gray'}
          onClick={copy}
        >
          {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
        </ActionIcon>
      </Tooltip>
    </Box>
  );
}
