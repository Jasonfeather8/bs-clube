import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';

export interface ScrollThumbState {
  visible: boolean;
  width: number;
}

interface UseHorizontalScrollDragOptions {
  /** Muda quando o conteúdo da área rolável muda (ex.: quantidade de itens). */
  resetKey?: string | number;
  /** Enquanto falso, a barra não é medida nem exibida. */
  enabled?: boolean;
}

const MIN_THUMB_WIDTH = 40;
const DRAG_THRESHOLD_PX = 4;

function computeThumbWidth(element: HTMLDivElement) {
  const viewportWidth = element.clientWidth;
  if (viewportWidth <= 0 || element.scrollWidth <= 0) return 0;
  return Math.min(
    Math.max((viewportWidth / element.scrollWidth) * viewportWidth, MIN_THUMB_WIDTH),
    viewportWidth,
  );
}

/**
 * Rolagem horizontal com barra sempre visível: arraste com o mouse sobre o conteúdo,
 * arraste/toque na própria barra e clique na trilha para pular. No toque, o conteúdo
 * continua usando a rolagem nativa do navegador.
 *
 * A posição da barra é aplicada direto no DOM (sem estado do React) para a rolagem
 * não re-renderizar a lista a cada quadro.
 */
export function useHorizontalScrollDrag({ resetKey, enabled = true }: UseHorizontalScrollDragOptions = {}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const [thumb, setThumb] = useState<ScrollThumbState>({ visible: false, width: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef(0);
  const metricsRef = useRef({ maxScroll: 0, maxLeft: 0 });
  const contentDrag = useRef({ active: false, pointerId: -1, startX: 0, startScrollLeft: 0, moved: false });
  const thumbDrag = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    maxScroll: 0,
    maxLeft: 0,
  });

  const applyThumbPosition = useCallback(() => {
    const element = scrollRef.current;
    const thumbElement = thumbRef.current;
    if (!element || !thumbElement) return;
    const { maxScroll, maxLeft } = metricsRef.current;
    const left = maxScroll > 0 && maxLeft > 0 ? (element.scrollLeft / maxScroll) * maxLeft : 0;
    thumbElement.style.transform = `translate3d(${left}px, 0, 0)`;
  }, []);

  const measure = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;
    const viewportWidth = element.clientWidth;
    const maxScroll = element.scrollWidth - viewportWidth;
    const width = computeThumbWidth(element);
    if (maxScroll <= 1 || width <= 0) {
      metricsRef.current = { maxScroll: 0, maxLeft: 0 };
      setThumb((previous) => (previous.visible ? { visible: false, width: 0 } : previous));
      return;
    }
    metricsRef.current = { maxScroll, maxLeft: Math.max(viewportWidth - width, 0) };
    setThumb((previous) =>
      previous.visible && Math.abs(previous.width - width) < 0.5 ? previous : { visible: true, width },
    );
    applyThumbPosition();
  }, [applyThumbPosition]);

  // Mantém a barra alinhada logo depois de ela aparecer/mudar de tamanho.
  useLayoutEffect(() => {
    applyThumbPosition();
  }, [applyThumbPosition, thumb.visible, thumb.width]);

  useEffect(() => {
    if (!enabled) return;
    const element = scrollRef.current;
    if (!element) return;
    measure();

    const handleScroll = () => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = 0;
        applyThumbPosition();
      });
    };

    element.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', measure);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    observer?.observe(element);
    return () => {
      element.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', measure);
      observer?.disconnect();
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
    };
  }, [applyThumbPosition, enabled, measure, resetKey]);

  const handleWindowPointerMove = useCallback((event: PointerEvent) => {
    const drag = contentDrag.current;
    const element = scrollRef.current;
    if (!drag.active || !element || event.pointerId !== drag.pointerId) return;
    const delta = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD_PX) return;
      drag.moved = true;
    }
    element.scrollLeft = drag.startScrollLeft - delta;
  }, []);

  const handleWindowPointerUp = useCallback(
    (event: PointerEvent) => {
      const drag = contentDrag.current;
      if (!drag.active || event.pointerId !== drag.pointerId) return;
      drag.active = false;
      setIsDragging(false);
      const element = scrollRef.current;
      if (element) element.style.userSelect = '';
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    },
    [handleWindowPointerMove],
  );

  const handleContentPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      // Apenas o mouse arrasta o conteúdo; no toque a rolagem nativa é melhor.
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      const element = scrollRef.current;
      if (!element) return;
      contentDrag.current = {
        active: true,
        pointerId: event.pointerId,
        startX: event.clientX,
        startScrollLeft: element.scrollLeft,
        moved: false,
      };
      element.style.userSelect = 'none';
      // Sem o snap enquanto arrasta: o navegador não "puxa" a posição de volta.
      setIsDragging(true);
      window.addEventListener('pointermove', handleWindowPointerMove);
      window.addEventListener('pointerup', handleWindowPointerUp);
      window.addEventListener('pointercancel', handleWindowPointerUp);
    },
    [handleWindowPointerMove, handleWindowPointerUp],
  );

  const handleContentClickCapture = useCallback((event: ReactMouseEvent<HTMLDivElement>) => {
    if (!contentDrag.current.moved) return;
    // O gesto foi um arraste: não seleciona o item que estava sob o cursor.
    event.preventDefault();
    event.stopPropagation();
    contentDrag.current.moved = false;
  }, []);

  const handleTrackPointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const element = scrollRef.current;
    if (!element || event.target !== event.currentTarget) return;
    const { maxScroll, maxLeft } = metricsRef.current;
    const width = computeThumbWidth(element);
    if (maxScroll <= 0 || maxLeft <= 0 || width <= 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const ratio = Math.min(Math.max((clickX - width / 2) / maxLeft, 0), 1);
    element.scrollLeft = ratio * maxScroll;
  }, []);

  const handleThumbPointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const element = scrollRef.current;
    if (!element) return;
    const viewportWidth = element.clientWidth;
    const maxScroll = element.scrollWidth - viewportWidth;
    const width = computeThumbWidth(element);
    const maxLeft = Math.max(viewportWidth - width, 0);
    if (maxScroll <= 0 || maxLeft <= 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    thumbDrag.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: element.scrollLeft,
      maxScroll,
      maxLeft,
    };
    setIsDragging(true);
  }, []);

  const handleThumbPointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = thumbDrag.current;
    const element = scrollRef.current;
    if (!drag.active || !element || event.pointerId !== drag.pointerId || drag.maxLeft <= 0) return;
    const delta = event.clientX - drag.startX;
    element.scrollLeft = drag.startScrollLeft + (delta * drag.maxScroll) / drag.maxLeft;
  }, []);

  const handleThumbPointerUp = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = thumbDrag.current;
    if (!drag.active || event.pointerId !== drag.pointerId) return;
    drag.active = false;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }, []);

  return {
    scrollRef,
    thumbRef,
    thumb,
    isDragging,
    contentProps: {
      onPointerDown: handleContentPointerDown,
      onClickCapture: handleContentClickCapture,
    },
    trackProps: {
      onPointerDown: handleTrackPointerDown,
    },
    thumbProps: {
      onPointerDown: handleThumbPointerDown,
      onPointerMove: handleThumbPointerMove,
      onPointerUp: handleThumbPointerUp,
      onPointerCancel: handleThumbPointerUp,
    },
  };
}
