import { HashRouter, Routes, Route } from 'react-router-dom';
import { MantineProvider, AppShell, Box, Burger, Text, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Sidebar } from './components/Sidebar';
import { RoadmapPage } from './pages/RoadmapPage';
import { PhasePage } from './pages/PhasePage';
import { LessonPage } from './pages/LessonPage';
import { useProgress } from './hooks/useProgress';
import '@mantine/core/styles.css';

const theme = {
  primaryColor: 'violet',
  fontFamily: 'Inter, system-ui, sans-serif',
  defaultRadius: 'md',
};

export default function App() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const { completed, toggle: toggleLesson, reset } = useProgress();

  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <HashRouter>
        <AppShell
          header={{ height: 52 }}
          navbar={{ width: 240, breakpoint: 'sm', collapsed: { mobile: !opened } }}
          padding="md"
          styles={{
            main: { background: '#101113', minHeight: '100vh' },
            navbar: { background: '#141517', borderRight: '1px solid #2c2e33' },
            header: { background: '#141517', borderBottom: '1px solid #2c2e33' },
          }}
        >
          <AppShell.Header>
            <Group h="100%" px="md" gap="sm">
              <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
              <Text fw={700} size="sm" c="white">Claude Code Learning</Text>
            </Group>
          </AppShell.Header>

          <AppShell.Navbar>
            <Sidebar completed={completed} onReset={reset} onClose={close} />
          </AppShell.Navbar>

          <AppShell.Main>
            <Box maw={720} mx="auto">
              <Routes>
                <Route path="/" element={<RoadmapPage completed={completed} />} />
                <Route path="/phase/:id" element={<PhasePage completed={completed} />} />
                <Route path="/lesson/:id" element={<LessonPage completed={completed} onToggle={toggleLesson} />} />
              </Routes>
            </Box>
          </AppShell.Main>
        </AppShell>
      </HashRouter>
    </MantineProvider>
  );
}
