import { NavLink, ScrollArea, Text, Box, Badge, Progress, Group, ActionIcon, Tooltip } from '@mantine/core';
import { IconHome, IconCheck, IconRefresh } from '@tabler/icons-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { phases } from '../data/curriculum';

export function Sidebar({ completed, onReset, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  const totalLessons = phases.reduce((a, p) => a + p.lessons.length, 0);
  const completedCount = Object.values(completed).filter(Boolean).length;
  const pct = Math.round((completedCount / totalLessons) * 100);

  const go = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <Box h="100%" display="flex" style={{ flexDirection: 'column' }}>
      {/* Header */}
      <Box p="md" style={{ borderBottom: '1px solid #2c2e33' }}>
        <Group justify="space-between" mb={4}>
          <Text fw={700} size="sm" c="white">Claude Code</Text>
          <Tooltip label="Reset progress">
            <ActionIcon size="xs" variant="subtle" color="gray" onClick={onReset}>
              <IconRefresh size={12} />
            </ActionIcon>
          </Tooltip>
        </Group>
        <Text size="xs" c="dimmed" mb={6}>{completedCount}/{totalLessons} lessons complete</Text>
        <Progress value={pct} size="xs" color="teal" />
      </Box>

      {/* Nav */}
      <ScrollArea flex={1} p="xs">
        <NavLink
          label="Roadmap"
          leftSection={<IconHome size={14} />}
          active={location.pathname === '/'}
          onClick={() => go('/')}
          styles={{ root: { borderRadius: 6, marginBottom: 2 } }}
        />

        {phases.map((phase) => {
          const phaseDone = phase.lessons.filter(l => completed[l.id]).length;
          return (
            <Box key={phase.id} mb={4}>
              <NavLink
                label={
                  <Group gap={6} wrap="nowrap">
                    <Text size="xs" fw={600} style={{ color: phase.hex }} truncate>
                      {phase.number}. {phase.title}
                    </Text>
                    <Badge size="xs" variant="light" color={phase.color} style={{ flexShrink: 0 }}>
                      {phaseDone}/{phase.lessons.length}
                    </Badge>
                  </Group>
                }
                active={location.pathname === `/phase/${phase.id}`}
                onClick={() => go(`/phase/${phase.id}`)}
                styles={{ root: { borderRadius: 6 } }}
              />
              {phase.lessons.map((lesson) => (
                <NavLink
                  key={lesson.id}
                  pl={24}
                  label={
                    <Group gap={6} wrap="nowrap">
                      {completed[lesson.id] && <IconCheck size={11} color="var(--mantine-color-teal-4)" style={{ flexShrink: 0 }} />}
                      <Text size="xs" truncate c={completed[lesson.id] ? 'teal.4' : 'dimmed'}>
                        {lesson.title}
                      </Text>
                    </Group>
                  }
                  active={location.pathname === `/lesson/${lesson.id}`}
                  onClick={() => go(`/lesson/${lesson.id}`)}
                  styles={{ root: { borderRadius: 6, marginBottom: 1 } }}
                />
              ))}
            </Box>
          );
        })}
      </ScrollArea>
    </Box>
  );
}
