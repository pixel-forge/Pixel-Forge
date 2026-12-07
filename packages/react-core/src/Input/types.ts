import type { ComponentProps, FC } from 'react';

export type Props = ComponentProps<'input'> & {};

export type InputComponent = FC<Props> & {
  Email: FC<Props>;
  Password: FC<Props>;
  Search: FC<Props>;
  Tel: FC<Props>;
  URL: FC<Props>;
  Number: FC<Props>;
};