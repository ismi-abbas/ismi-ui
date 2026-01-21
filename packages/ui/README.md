# @repo/ui

A React component library built with Panda CSS and Base UI.

## Installation

```bash
npm install @repo/ui
# or
pnpm add @repo/ui
# or
yarn add @repo/ui
```

## Usage

Import the CSS file in your root:

```jsx
import "@repo/ui/styles.css";
```

Import components:

```jsx
import { Button, Card, Code } from "@repo/ui";
```

## Components

### Button

```jsx
<Button variant="primary" size="md">
  Click me
</Button>
```

### Card

```jsx
<Card title="Hello" href="https://example.com">
  Card content
</Card>
```

### Code

```jsx
<code>const code = 'example';</code>
```

## Styling

This library uses Panda CSS for styling. You can use the `css` function for custom styles:

```jsx
import { css } from "@repo/ui";

const myClass = css({
  bg: "gray50",
  color: "black",
  p: "4",
});
```
