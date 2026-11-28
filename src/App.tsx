import { AccessibilityProvider } from './context/AccessibilityContext';
import { ScrollProvider } from './scroll/ScrollContext';
import Stage from './stage/Stage';
import Chrome from './ui/Chrome';
import {
  ActOpen,
  ActProblem,
  ActAdapt,
  ActForm,
  ActOffline,
  ActPricing,
  ActClose,
} from './story/Acts';

export default function App() {
  return (
    <AccessibilityProvider>
      <ScrollProvider>
        <a
          href="#problem"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:font-bold focus:text-ink-900"
        >
          Skip to content
        </a>

        {/* One WebGL layer, fixed behind the whole document */}
        <Stage />
        <Chrome />

        {/* The story scrolls over it */}
        <main className="relative z-10">
          <ActOpen />
          <ActProblem />
          <ActAdapt />
          <ActForm />
          <ActOffline />
          <ActPricing />
          <ActClose />
        </main>

        <footer className="relative z-10 border-t border-ink-600/60 py-10 text-center">
          <p className="text-xs text-muted-dark">
            &copy; {new Date().getFullYear()} KYNIVA
          </p>
        </footer>
      </ScrollProvider>
    </AccessibilityProvider>
  );
}
