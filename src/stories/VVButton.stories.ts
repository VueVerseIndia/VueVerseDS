import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import {
  VVButton,
  VVBtnSize,
  VVBtnType,
  type VVButtonProps,
} from '../components/VVButton'

type VVButtonArgs = VVButtonProps & {
  onClick?: (event: MouseEvent) => void
}

const meta: Meta<VVButtonArgs> = {
  title: 'Components/VVButton',
  component: VVButton,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: Object.values(VVBtnType),
    },
    size: {
      control: 'select',
      options: Object.values(VVBtnSize),
    },
    disabled: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
  },
  args: {
    type: VVBtnType.Primary,
    size: VVBtnSize.Medium,
    disabled: false,
    label: 'Button',
    onClick: fn(),
  },
  render: (args) => ({
    components: { VVButton },
    setup() {
      return { args }
    },
    template: '<VVButton v-bind="args" @click="args.onClick" />',
  }),
}

export default meta
type Story = StoryObj<VVButtonArgs>

export const Default: Story = {}

export const Primary: Story = {
  args: {
    type: VVBtnType.Primary,
    label: 'Primary',
  },
}

export const Secondary: Story = {
  args: {
    type: VVBtnType.Secondary,
    label: 'Secondary',
  },
}

export const Outline: Story = {
  args: {
    type: VVBtnType.Outline,
    label: 'Outline',
  },
}

export const Text: Story = {
  args: {
    type: VVBtnType.Text,
    label: 'Text',
  },
}

export const Danger: Story = {
  args: {
    type: VVBtnType.Danger,
    label: 'Danger',
  },
}

export const Small: Story = {
  args: {
    size: VVBtnSize.Small,
    label: 'Small',
  },
}

export const Medium: Story = {
  args: {
    size: VVBtnSize.Medium,
    label: 'Medium',
  },
}

export const Large: Story = {
  args: {
    size: VVBtnSize.Large,
    label: 'Large',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    label: 'Disabled',
  },
}
