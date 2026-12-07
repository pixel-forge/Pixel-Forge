import type { FC } from 'react';
import './Input.scss';
import type { Props } from './types';
import { joinStrings } from '@pixel-forge/utils/string';

export const Input_Base: FC<Props> = ({ className, ...rest }) => {
  const _className = joinStrings(['pf-input', className]);
  return <input className={_className} {...rest} />;
};

export const Input_Email: FC<Props> = (p) => (
  <Input_Base type={'email'} autoComplete={'email'} {...p} />
);

export const Input_Password: FC<Props> = (p) => <Input_Base type={'password'} {...p} />;

export const Input_Search: FC<Props> = (p) => <Input_Base type={'search'} {...p} />;

export const Input_Telephone: FC<Props> = (p) => (
  <Input_Base type={'tel'} autoComplete={'tel'} {...p} />
);

export const Input_URL: FC<Props> = (p) => <Input_Base type={'url'} autoComplete={'url'} {...p} />;

export const Input_Number: FC<Props> = (p) => <Input_Base type={'number'} {...p} />;
