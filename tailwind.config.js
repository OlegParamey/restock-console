/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{ts,tsx}'],
	theme: {
		extend: {
			colors: {
				console: {
					bg: '#ffffff',
					'bg-alt': '#f7f8f9',
					'bg-header': '#fafbfc',
					'hover-bg-dark': '#f4f4f5',

					border: '#e4e4e7',
					'border-soft': '#f0f1f3',
					'border-strong': '#e0e3e6',

					'text-primary': '#18181b',
					'text-secondary': '#52525b',
					'text-tertiary': '#71717a',
					'text-muted': '#8a9099',
					'text-muted-light': '#b6bcc3',
					'text-disabled': '#c2c7cd',
					'text-on-accent': '#ffffff',
					'text-body': '#3a3f45',

					accent: '#6366f1',
					'accent-hover': '#4f46e5',
					'focus-ring': '#bcd0f7',
					'hover-bg': '#f5f8ff',

					'warning-border': '#feaaaa',
					'warning-bg': '#ffeded',
					'warning-bg-row': '#ffdcdc',
					'warning-text': '#b40909',
					'warning-accent': '#f50b0b',

					rating: '#f59e0b',
					page: '#f4f5f6',
					scrollbar: '#d5d8dc',
				},
			},
			fontFamily: {
				mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
			},
		},
	},
	plugins: [],
};
