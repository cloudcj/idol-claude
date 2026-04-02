import { Box, Title, Text, Card, Group, Badge, SimpleGrid, Stack, Progress, RingProgress, Center } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { phases } from '../data/curriculum';

export function RoadmapPage({ completed }) {
  const navigate = useNavigate();
  const totalLessons = phases.reduce((a, p) => a + p.lessons.length, 0);
  const completedCount = Object.values(completed).filter(Boolean).length;
  const pct = Math.round((completedCount / totalLessons) * 100);

  return (
    <Box>
      {/* Hero */}
      <Box mb="xl">
        <Group gap="xl" align="flex-start" wrap="wrap">
          <Box flex={1} style={{ minWidth: 200 }}>
            <Title order={1} size="h2" mb={4}>Claude Code Roadmap</Title>
            <Text c="dimmed" size="sm" mb="md">
              A structured learning path from first install to multi-agent orchestration.
            </Text>
            <Group gap="xs">
              <Text size="sm" c="dimmed">{completedCount}/{totalLessons} lessons</Text>
              <Progress value={pct} size="sm" color="teal" flex={1} style={{ maxWidth: 200 }} />
              <Text size="sm" c="teal.4" fw={600}>{pct}%</Text>
            </Group>
          </Box>
          <RingProgress
            size={90}
            thickness={8}
            sections={[{ value: pct, color: 'teal' }]}
            label={<Center><Text size="xs" fw={700} c="teal.4">{pct}%</Text></Center>}
          />
        </Group>
      </Box>

      {/* Phases */}
      <Stack gap="lg">
        {phases.map((phase, idx) => {
          const phaseDone = phase.lessons.filter(l => completed[l.id]).length;
          const phasePct = Math.round((phaseDone / phase.lessons.length) * 100);

          return (
            <Box key={phase.id}>
              {/* Phase header */}
              <Box
                p="md"
                mb="xs"
                style={{
                  background: `${phase.hex}18`,
                  border: `1px solid ${phase.hex}40`,
                  borderRadius: 12,
                  cursor: 'pointer',
                }}
                onClick={() => navigate(`/phase/${phase.id}`)}
              >
                <Group justify="space-between" wrap="wrap" gap="xs">
                  <Box>
                    <Group gap="xs" mb={2}>
                      <Badge color={phase.color} variant="filled" size="sm">Phase {phase.number}</Badge>
                      <Text fw={700} size="md" style={{ color: phase.hex }}>{phase.title}</Text>
                    </Group>
                    <Text size="xs" c="dimmed">{phase.subtitle}</Text>
                  </Box>
                  <Group gap="xs">
                    <Text size="xs" c="dimmed">{phaseDone}/{phase.lessons.length}</Text>
                    <Progress value={phasePct} size="xs" color={phase.color} w={80} />
                    <IconArrowRight size={14} color={phase.hex} />
                  </Group>
                </Group>
              </Box>

              {/* Lesson cards */}
              <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="xs">
                {phase.lessons.map((lesson) => (
                  <Card
                    key={lesson.id}
                    padding="sm"
                    radius="md"
                    withBorder
                    style={{
                      cursor: 'pointer',
                      borderColor: completed[lesson.id] ? 'var(--mantine-color-teal-6)' : '#2c2e33',
                      background: completed[lesson.id] ? 'rgba(18,184,134,0.06)' : 'transparent',
                      transition: 'border-color 0.15s, background 0.15s',
                    }}
                    onClick={() => navigate(`/lesson/${lesson.id}`)}
                  >
                    <Group justify="space-between" mb={4}>
                      <Text size="sm" fw={600}>{lesson.title}</Text>
                      {completed[lesson.id] && (
                        <Badge size="xs" color="teal" variant="light">Done</Badge>
                      )}
                    </Group>
                    <Text size="xs" c="dimmed" mb={4}>{lesson.subtitle}</Text>
                    <Text size="xs" c="dimmed" style={{ opacity: 0.6 }}>{lesson.duration}</Text>
                  </Card>
                ))}
              </SimpleGrid>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
}
