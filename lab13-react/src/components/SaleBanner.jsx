import { useCountdown } from '../hooks/useCountdown';
import { formatTime } from '../utils/format';
import Button from './ui/Button';

const SALE_SECONDS = 10 * 60;

// This component re-renders every second, but its parent does not: state is local to the banner.
function SaleBanner() {
  const { remaining, isFinished, reset } = useCountdown(SALE_SECONDS);

  return (
    <div className="banner" role="timer">
      {isFinished ? (
        <>
          <span>The flash sale has ended.</span>
          <Button variant="secondary" size="sm" onClick={reset}>
            Restart sale
          </Button>
        </>
      ) : (
        <span>
          Flash sale ends in <strong>{formatTime(remaining)}</strong>
        </span>
      )}
    </div>
  );
}

export default SaleBanner;
