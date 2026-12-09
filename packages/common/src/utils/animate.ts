export type AnimateOption = { stop: () => void; start: () => void };

export function animate(tween: (t: number) => void, duration: number, ease: Function, callback?: Function): AnimateOption {
    const start = getTimestamp();
    let stopAnimation = false;
    let rafId: number | null = null;

    function tick(now: number) {
        if (stopAnimation) {
            return;
        }
        const elapsed = now - start;
        const t = duration <= 0 ? 1 : Math.max(0, Math.min(elapsed / duration, 1));
        tween(ease(t));
        if (t < 1) {
            rafId = requestAnimationFrame(tick);
        } else if (callback) {
            callback();
        }
    }

    rafId = requestAnimationFrame(tick);
    return {
        stop: () => {
            stopAnimation = true;
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        },
        start: () => {
            stopAnimation = false;
            rafId = requestAnimationFrame(tick);
        }
    };
}

export function getTimestamp() {
    if (window.performance && window.performance.now) {
        return window.performance.now();
    } else {
        return Date.now();
    }
}

export function linear(t: number) {
    return t;
}

export function easeOutCubic(t: number) {
    return 1 - Math.pow(1 - t, 3);
}
