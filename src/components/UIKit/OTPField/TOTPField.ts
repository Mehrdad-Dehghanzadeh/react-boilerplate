import type { ComponentProps } from 'react'
import type { InputProps } from '@ts/FormElements'

export type OTPFieldProps = Omit<ComponentProps<'input'>, 'size'> &
  InputProps & {
    length?: number
  }
