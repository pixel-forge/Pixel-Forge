import type { FC } from 'react';
import type { Props } from './types';
import { joinStrings } from '@pixel-forge/utils/string';
import './TextArea.scss';

export const TextArea: FC<Props> = ({className, ...rest}) => {
  const _className = joinStrings(['pf-textarea', className]);
  return <textarea className={_className}{...rest} />;
}