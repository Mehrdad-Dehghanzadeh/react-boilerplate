import { useId } from 'react'
import type { ControllerRenderProps } from 'react-hook-form'

export type ConfigFormElements = {
  id: string | undefined
  clearCb?: () => void
  clearable?: boolean
  field?: ControllerRenderProps
  disabled?: boolean
  helperText?: string
  helperCb?: (filedValue: string | number) => string
}

export function useFormElements({
  id,
  field,
  clearCb,
  clearable,
  disabled,
  helperCb,
  helperText
}: ConfigFormElements) {
  const _id = useId()

  const setSelfId = (): string => {
    return `${_id}-${id ?? ''}` as string
  }

  const selfId = setSelfId()

  const clear = () => {
    field?.onChange?.('')
    clearCb?.()
  }

  const enableClear = (): boolean => {
    return Boolean(clearable) && Boolean(field?.value) && Boolean(!disabled)
  }

  const enableHelper = (): boolean => {
    return Boolean(helperCb || helperText)
  }

  return {
    selfId,
    enableClear,
    clear,
    enableHelper
  }
}
