// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { MantineProvider } from "@mantine/core";
import { useDarkMode } from "storybook-dark-mode";
import { Preview } from "@storybook/nextjs-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

// theme.ts file from previous step

export const decorators = [
  (Story: any) => {
    const isDark = useDarkMode();
    return (
      <MantineProvider defaultColorScheme={isDark ? "dark" : "light"}>
        <Story />
      </MantineProvider>
    );
  },
];

const preview: Preview = {
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  initialGlobals: {
    viewport: { value: "iphone12promax", isRotated: false },
  },
};

export default preview;
