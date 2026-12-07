import type {InputComponent} from './types';
import {
  Input_Base,
  Input_Email,
  Input_Number,
  Input_Password,
  Input_Search,
  Input_Telephone,
  Input_URL,
} from './Input';

export const Input: InputComponent = Object.assign(Input_Base, {
  Email: Input_Email,
  Password: Input_Password,
  Search: Input_Search,
  Tel: Input_Telephone,
  URL: Input_URL,
  Number: Input_Number,
});
