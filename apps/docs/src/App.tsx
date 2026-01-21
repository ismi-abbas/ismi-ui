import './App.css';
import { Button, Card, Code } from '@ismi-ui/react';

const App = () => {
  return (
    <div className="content">
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>

      <div
        style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          marginTop: '2rem',
        }}
      >
        <Button variant="primary">Primary Button</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <Card title="Welcome" href="https://example.com">
          This is a card component from <Code>@repo/ui</Code>
        </Card>
      </div>
    </div>
  );
};

export default App;
