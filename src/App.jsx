import AppShell from './components/layout/AppShell';
import { useChats } from './hooks/useChats';

export default function App() {
    const chatState = useChats();

    return <AppShell {...chatState} />;
}