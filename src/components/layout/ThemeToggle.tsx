import { useTheme } from '../../theme/ThemeProvider';
import { Icon } from '../ui/Icon';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === 'light' ? 'dark' : 'light';
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={`Switch to ${next} theme`}>
      <Icon name={theme === 'light' ? 'moon' : 'sun'} />
    </button>
  );
}