export enum VVBtnType {
  Primary = 'primary',
  Secondary = 'secondary',
  Outline = 'outline',
  Text = 'text',
  Danger = 'danger',
}

export enum VVBtnSize {
  Small = 'sm',
  Medium = 'md',
  Large = 'lg',
}

export interface VVButtonProps {
  type?: VVBtnType
  size?: VVBtnSize
  disabled?: boolean
  label?: string
}
