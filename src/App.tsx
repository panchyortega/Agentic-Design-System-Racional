import { Button } from './components/Button';
import './App.css';

function App() {
  return (
    <main style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ color: 'var(--content-primary)', margin: 0, fontSize: 'var(--font-size-2)' }}>Variants</h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <Button label="Primary" variant="primary" />
          <Button label="Secondary" variant="secondary" />
          <Button label="Terciary" variant="terciary" />
          <Button label="Outlined" variant="outlined" />
          <Button label="OutlinedStocks" variant="outlined-stocks" />
          <Button label="OutlinedBrand" variant="outlined-brand" />
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ color: 'var(--content-primary)', margin: 0, fontSize: 'var(--font-size-2)' }}>Sizes</h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <Button label="XSmall" size="xsmall" />
          <Button label="Small" size="small" />
          <Button label="Medium" size="medium" />
          <Button label="Large" size="large" />
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ color: 'var(--content-primary)', margin: 0, fontSize: 'var(--font-size-2)' }}>States</h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <Button label="Default" />
          <Button label="Disabled" disabled />
          <Button label="Loading" loading />
        </div>
      </section>

    </main>
  );
}

export default App;
