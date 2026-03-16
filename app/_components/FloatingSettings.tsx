'use client';

import { ActionIcon, Modal, Stack, Switch, Text, Group, Button, useMantineColorScheme, Select, Divider } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useFont } from './FontProvider';
import { useLayout, SECTION_LABELS } from './LayoutProvider';
import { useTheme, THEME_OPTIONS, type ThemeId } from './ThemeProvider';

type FontOption = 'font-sans' | 'font-serif' | 'font-mono';

export default function FloatingSettings() {
  const [opened, { open, close }] = useDisclosure(false);
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const { font, setFont } = useFont();
  const { order, moveUp, moveDown } = useLayout();
  const { theme, setTheme } = useTheme();

  const isDark = colorScheme === 'dark';

  return (
    <>
      <ActionIcon
        variant="filled"
        color="dark"
        size="xl"
        radius="xl"
        className="!fixed top-1/2 right-4 -translate-y-1/2 shadow-xl hover:shadow-2xl transition-all hover:scale-105 z-50 bg-stone-900"
        onClick={open}
        aria-label="Open Settings"
        style={{ width: 56, height: 56 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </ActionIcon>

      <Modal opened={opened} onClose={close} title={<Text fw={600} size="lg">Application Settings</Text>} centered zIndex={1000} radius="md" overlayProps={{ blur: 3, opacity: 0.5 }}>
        <Stack gap="lg" mt="sm">
          <div>
            <Text size="sm" fw={500} mb={4}>Color Theme</Text>
            <Text size="xs" c="dimmed" mb="sm">Choose an accent color for the site</Text>
            <Group gap="sm">
              {THEME_OPTIONS.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTheme(t.value)}
                  title={t.label}
                  style={{ backgroundColor: t.swatch }}
                  className={`w-9 h-9 rounded-full border-2 transition-all cursor-pointer hover:scale-110 ${
                    theme === t.value ? 'border-stone-900 dark:border-white ring-2 ring-offset-2 ring-stone-400 scale-110' : 'border-transparent'
                  }`}
                />
              ))}
            </Group>
          </div>
          <Group justify="space-between" align="center">
            <div>
              <Text size="sm" fw={500}>Typography</Text>
              <Text size="xs" c="dimmed">Select global font family</Text>
            </div>
            <Select 
              value={font} 
              onChange={(val) => setFont(val as FontOption)} 
              data={[
                { value: 'font-sans', label: 'Default (Sans)' },
                { value: 'font-serif', label: 'Serif' },
                { value: 'font-mono', label: 'Monospace' }
              ]} 
              w={140}
              allowDeselect={false}
              comboboxProps={{ zIndex: 2000 }}
            />
          </Group>

          <Group justify="space-between" align="center">
            <div>
              <Text size="sm" fw={500}>Notifications</Text>
              <Text size="xs" c="dimmed">Receive email updates and alerts</Text>
            </div>
            <Switch defaultChecked size="md" color="dark" />
          </Group>

          <Group justify="space-between" align="center">
            <div>
              <Text size="sm" fw={500}>Dark Mode</Text>
              <Text size="xs" c="dimmed">Switch to dark color theme</Text>
            </div>
            <Switch
              size="md"
              color="dark"
              checked={isDark}
              onChange={() => setColorScheme(isDark ? 'light' : 'dark')}
            />
          </Group>

          <Group justify="space-between" align="center">
            <div>
              <Text size="sm" fw={500}>Analytics</Text>
              <Text size="xs" c="dimmed">Help us improve by sharing usage data</Text>
            </div>
            <Switch defaultChecked size="md" color="dark" />
          </Group>

          <Divider />

          <div>
            <Text size="sm" fw={500} mb={4}>Section Order</Text>
            <Text size="xs" c="dimmed" mb="sm">Rearrange the page sections</Text>
            <Stack gap="xs">
              {order.map((id, idx) => (
                <Group key={id} justify="space-between" align="center" className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-stone-800 border border-gray-200 dark:border-stone-700">
                  <Text size="sm">{SECTION_LABELS[id]}</Text>
                  <Group gap={4}>
                    <ActionIcon
                      size="sm"
                      variant="subtle"
                      color="dark"
                      disabled={idx === 0}
                      onClick={() => moveUp(id)}
                      aria-label={`Move ${SECTION_LABELS[id]} up`}
                    >
                      ↑
                    </ActionIcon>
                    <ActionIcon
                      size="sm"
                      variant="subtle"
                      color="dark"
                      disabled={idx === order.length - 1}
                      onClick={() => moveDown(id)}
                      aria-label={`Move ${SECTION_LABELS[id]} down`}
                    >
                      ↓
                    </ActionIcon>
                  </Group>
                </Group>
              ))}
            </Stack>
          </div>

          <Button fullWidth mt="md" color="dark" radius="md" size="md" onClick={close}>
            Save Preferences
          </Button>
        </Stack>
      </Modal>
    </>
  );
}
