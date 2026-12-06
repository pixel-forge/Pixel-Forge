import type { ComponentProps, ReactNode, MouseEvent } from "react";

export type Variant = 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'text' | {} & string;

export const Phase = {
    Idle: 'idle',
    InProgress: 'in-progress',
    Failure: 'failure',
    Success: 'success',
} as const;

export type Phase = typeof Phase[keyof typeof Phase];

export type Props = Omit<ComponentProps<'button'>,'onClick'> & {
    variant: Variant;
    onClick: (e: MouseEvent<HTMLButtonElement>) => (void | Promise<void>);
    phaseRenderer?: {
        inProgress?: () => ReactNode;
        onSuccess?: () => ReactNode;
        onFailure?: () => ReactNode;
    };
    phaseSwitchTimeout?: number;
};