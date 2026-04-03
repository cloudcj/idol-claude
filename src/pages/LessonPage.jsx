import { Box, Title, Text, Badge, Group, Button, Paper, List, ThemeIcon, Divider, Stepper, Stack } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { IconCheck, IconArrowLeft, IconArrowRight, IconBulb } from '@tabler/icons-react';
import { useNavigate, useParams } from 'react-router-dom';
import { getLessonById, getAllLessons } from '../data/curriculum';
import { CodeBlock } from '../components/CodeBlock';

export function LessonPage({ completed, onToggle }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width: 600px)');
  const lesson = getLessonById(id);
  const allLessons = getAllLessons();
  const idx = allLessons.findIndex(l => l.id === id);
  const prev = allLessons[idx - 1];
  const next = allLessons[idx + 1];

  if (!lesson) return <Text c="dimmed">Lesson not found.</Text>;

  const { phase, content } = lesson;
  const done = completed[lesson.id];

  return (
    <Box>
      {/* Header */}
      <Box mb="xl">
        <Group mb="sm" gap="xs" wrap="wrap">
          <Badge
            color={phase.color}
            variant="light"
            size="sm"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(`/phase/${phase.id}`)}
          >
            Phase {phase.number}: {phase.title}
          </Badge>
          <Text size="xs" c="dimmed">{lesson.duration}</Text>
        </Group>
        <Title order={2} mb={4} style={{ lineHeight: 1.3 }}>{lesson.title}</Title>
        <Text c="dimmed" size="sm">{lesson.subtitle}</Text>
      </Box>

      {/* Overview */}
      <Paper p="md" radius="md" mb="xl" style={{ background: `${phase.hex}12`, border: `1px solid ${phase.hex}30` }}>
        <Text size="sm" style={{ whiteSpace: 'pre-line' }}>{content.overview}</Text>
      </Paper>

      {/* Steps */}
      <Box mb="xl">
        <Title order={4} mb="md">Steps</Title>
        <Stepper
          orientation="vertical"
          active={-1}
          styles={{
            step: { cursor: 'default' },
            stepBody: { minWidth: 0 },
            stepDescription: { minWidth: 0 },
          }}
        >
          {content.steps.map((step, i) => (
            <Stepper.Step
              key={i}
              label={<Text fw={600} size="sm">{step.title}</Text>}
              description={
                <Box pb="md" style={{ minWidth: 0, maxWidth: '100%' }}>
                  <Text size="sm" c="dimmed" mb="xs" style={{ whiteSpace: 'pre-line' }}>{step.body}</Text>
                  {step.code && <CodeBlock code={step.code} lang={step.lang} />}
                </Box>
              }
              color={phase.color}
            />
          ))}
        </Stepper>
      </Box>

      {/* Tips */}
      {content.tips?.length > 0 && (
        <Paper p="md" radius="md" mb="xl" style={{ background: '#1a1b1e', border: '1px solid #2c2e33' }}>
          <Group gap="xs" mb="sm">
            <ThemeIcon size="sm" color="yellow" variant="light" radius="xl">
              <IconBulb size={12} />
            </ThemeIcon>
            <Text size="sm" fw={600}>Tips</Text>
          </Group>
          <List size="sm" spacing={6}>
            {content.tips.map((tip, i) => (
              <List.Item key={i} c="dimmed">{tip}</List.Item>
            ))}
          </List>
        </Paper>
      )}

      <Divider mb="xl" />

      {/* Bottom nav — stacks on mobile */}
      {isMobile ? (
        <Stack gap="sm">
          <Button
            fullWidth
            variant={done ? 'light' : 'filled'}
            color={done ? 'teal' : phase.color}
            size="md"
            leftSection={done ? <IconCheck size={16} /> : null}
            onClick={() => onToggle(lesson.id)}
          >
            {done ? 'Completed' : 'Mark as Complete'}
          </Button>
          <Group grow gap="sm">
            {prev ? (
              <Button
                variant="subtle"
                color="gray"
                size="sm"
                leftSection={<IconArrowLeft size={14} />}
                onClick={() => navigate(`/lesson/${prev.id}`)}
                style={{ flex: 1, overflow: 'hidden' }}
              >
                <Text size="sm" truncate>Prev</Text>
              </Button>
            ) : <Box style={{ flex: 1 }} />}
            {next ? (
              <Button
                variant="light"
                color={next.phase.color}
                size="sm"
                rightSection={<IconArrowRight size={14} />}
                onClick={() => navigate(`/lesson/${next.id}`)}
                style={{ flex: 1, overflow: 'hidden' }}
              >
                <Text size="sm" truncate>Next</Text>
              </Button>
            ) : <Box style={{ flex: 1 }} />}
          </Group>
        </Stack>
      ) : (
        <Group justify="space-between" wrap="wrap" gap="sm">
          <Group gap="sm">
            {prev && (
              <Button
                variant="subtle"
                color="gray"
                size="sm"
                leftSection={<IconArrowLeft size={14} />}
                onClick={() => navigate(`/lesson/${prev.id}`)}
              >
                <Text size="sm" maw={160} truncate>{prev.title}</Text>
              </Button>
            )}
          </Group>
          <Group gap="sm">
            <Button
              variant={done ? 'light' : 'filled'}
              color={done ? 'teal' : phase.color}
              size="sm"
              leftSection={done ? <IconCheck size={14} /> : null}
              onClick={() => onToggle(lesson.id)}
            >
              {done ? 'Completed' : 'Mark as Complete'}
            </Button>
            {next && (
              <Button
                variant="light"
                color={next.phase.color}
                size="sm"
                rightSection={<IconArrowRight size={14} />}
                onClick={() => navigate(`/lesson/${next.id}`)}
              >
                <Text size="sm" maw={160} truncate>{next.title}</Text>
              </Button>
            )}
          </Group>
        </Group>
      )}
    </Box>
  );
}
