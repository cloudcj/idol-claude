import { Box, Title, Text, Card, Group, Badge, Stack, Progress } from '@mantine/core';
import { IconArrowRight, IconCheck } from '@tabler/icons-react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPhaseById } from '../data/curriculum';

export function PhasePage({ completed }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const phase = getPhaseById(id);

  if (!phase) return <Text c="dimmed">Phase not found.</Text>;

  const phaseDone = phase.lessons.filter(l => completed[l.id]).length;
  const pct = Math.round((phaseDone / phase.lessons.length) * 100);

  return (
    <Box>
      <Box mb="xl" p="md" style={{ background: `${phase.hex}18`, border: `1px solid ${phase.hex}40`, borderRadius: 12 }}>
        <Group mb={4}>
          <Badge color={phase.color} variant="filled">Phase {phase.number}</Badge>
        </Group>
        <Title order={2} style={{ color: phase.hex }} mb={4}>{phase.title}</Title>
        <Text c="dimmed" size="sm" mb="md">{phase.subtitle}</Text>
        <Group gap="xs">
          <Text size="sm" c="dimmed">{phaseDone}/{phase.lessons.length} lessons</Text>
          <Progress value={pct} size="sm" color={phase.color} flex={1} style={{ maxWidth: 200 }} />
          <Text size="sm" style={{ color: phase.hex }} fw={600}>{pct}%</Text>
        </Group>
      </Box>

      <Stack gap="sm">
        {phase.lessons.map((lesson, idx) => (
          <Card
            key={lesson.id}
            padding="md"
            radius="md"
            withBorder
            style={{
              cursor: 'pointer',
              borderColor: completed[lesson.id] ? 'var(--mantine-color-teal-6)' : '#2c2e33',
              background: completed[lesson.id] ? 'rgba(18,184,134,0.06)' : 'transparent',
            }}
            onClick={() => navigate(`/lesson/${lesson.id}`)}
          >
            <Group justify="space-between">
              <Group gap="sm">
                <Box
                  w={28}
                  h={28}
                  style={{
                    borderRadius: '50%',
                    background: completed[lesson.id] ? 'var(--mantine-color-teal-6)' : `${phase.hex}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {completed[lesson.id]
                    ? <IconCheck size={14} color="white" />
                    : <Text size="xs" fw={700} style={{ color: phase.hex }}>{idx + 1}</Text>
                  }
                </Box>
                <Box>
                  <Text fw={600} size="sm">{lesson.title}</Text>
                  <Text size="xs" c="dimmed">{lesson.subtitle}</Text>
                </Box>
              </Group>
              <Group gap="xs">
                <Text size="xs" c="dimmed">{lesson.duration}</Text>
                <IconArrowRight size={14} color={phase.hex} />
              </Group>
            </Group>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
