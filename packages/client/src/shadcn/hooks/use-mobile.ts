import * as React from 'react';

const MOBILE_QUERY = '(max-width: 767px)';

function subscribe(onChange: () => void) {
    const mql = window.matchMedia(MOBILE_QUERY);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
}

function getSnapshot() {
    return window.matchMedia(MOBILE_QUERY).matches;
}

export function useIsMobile() {
    return React.useSyncExternalStore(subscribe, getSnapshot, () => false);
}
