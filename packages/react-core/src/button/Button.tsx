import { type FC, type MouseEvent, type ReactElement, useEffect, useRef, useState } from 'react';
import { Phase, type Props } from './types';
import { isPromise } from '@pixel-forge/utils/object';
import { joinStrings } from '@pixel-forge/utils/string';
import './Button.scss';

export const Button: FC<Props> = ({
  variant,
  className,
  children,
  onClick,
  type,
  phaseRenderer,
  phaseSwitchTimeout,
  disabled,
  ...rest
}) => {
  const phaseRef = useRef<Phase>(Phase.Idle);
  const [phase, setPhase] = useState<Phase>(Phase.Idle);
  const phaseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const changePhase = (phase: Phase) => {
    phaseRef.current = phase;
    setPhase(phase);
  };

  useEffect(() => {
    if (phase !== Phase.Success && phase !== Phase.Failure) return;

    phaseTimer.current = setTimeout(() => {
      phaseTimer.current = undefined;
      changePhase(Phase.Idle);
    }, phaseSwitchTimeout ?? 1000);

    return () => {
      clearTimeout(phaseTimer.current);
      phaseTimer.current = undefined;
    };
  }, [phase, phaseSwitchTimeout]);

  const _onClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (!onClick || phaseRef.current !== Phase.Idle) return;

    const result = onClick(e);
    if (!isPromise(result)) return;

    changePhase(Phase.InProgress);
    result.then(() => changePhase(phaseRenderer?.onSuccess ? Phase.Success : Phase.Idle));
    result.catch(() => changePhase(phaseRenderer?.onFailure ? Phase.Failure : Phase.Idle));
  };

  const inProgress = phase === Phase.InProgress;
  const _className = joinStrings(['pf-button', className]);
  return (
    <button
      {...rest}
      className={_className}
      data-phase={phase}
      data-variant={variant}
      aria-busy={inProgress}
      disabled={disabled || inProgress}
      onClick={_onClick}
      type={type ?? 'button'}
    >
      <div className="pf-button__content">{children}</div>
      <div className="pf-button__phase-content" aria-hidden>
        {phase === Phase.InProgress && (phaseRenderer?.inProgress?.() ?? <DefaultLoader />)}
        {phase === Phase.Failure && phaseRenderer?.onFailure?.()}
        {phase === Phase.Success && phaseRenderer?.onSuccess?.()}
      </div>
    </button>
  );
};

function DefaultLoader(): ReactElement {
  return <div className="pf-button__loader" />;
}
