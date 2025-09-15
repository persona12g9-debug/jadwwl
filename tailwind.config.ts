import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'snowfall': {
					'0%': {
						transform: 'translateY(-100vh) rotate(0deg)',
						opacity: '1'
					},
					'100%': {
						transform: 'translateY(100vh) rotate(360deg)',
						opacity: '0'
					}
				},
				'glow': {
					'0%, 100%': {
						boxShadow: '0 0 20px hsl(262 83% 58% / 0.3)'
					},
					'50%': {
						boxShadow: '0 0 40px hsl(262 83% 58% / 0.6)'
					}
				},
				'float': {
					'0%, 100%': {
						transform: 'translateY(0px)'
					},
					'50%': {
						transform: 'translateY(-10px)'
					}
				},
				'rainbow': {
					'0%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
					'100%': { backgroundPosition: '0% 50%' }
				},
				'light-beam': {
					'0%': { 
						transform: 'translateY(-100vh) scaleY(0)',
						opacity: '0'
					},
					'10%': {
						opacity: '1',
						transform: 'translateY(-90vh) scaleY(0.3)'
					},
					'50%': {
						opacity: '0.8',
						transform: 'translateY(0vh) scaleY(1)'
					},
					'100%': { 
						transform: 'translateY(100vh) scaleY(0.2)',
						opacity: '0'
					}
				},
				'saber-chase': {
					'0%': {
						transform: 'translateX(-100%) translateY(0)',
						left: '0',
						top: '0',
						width: '100px',
						height: '3px'
					},
					'25%': {
						transform: 'translateX(0) translateY(-100%)',
						left: '100%',
						top: '0',
						width: '3px',
						height: '100px'
					},
					'50%': {
						transform: 'translateX(100%) translateY(0)',
						left: '100%',
						top: '100%',
						width: '100px',
						height: '3px'
					},
					'75%': {
						transform: 'translateX(0) translateY(100%)',
						left: '0',
						top: '100%',
						width: '3px',
						height: '100px'
					},
					'100%': {
						transform: 'translateX(-100%) translateY(0)',
						left: '0',
						top: '0',
						width: '100px',
						height: '3px'
					}
				},
				'saber-chase-2': {
					'0%': {
						transform: 'translateX(100%) translateY(0)',
						left: '100%',
						top: '100%',
						width: '100px',
						height: '3px'
					},
					'25%': {
						transform: 'translateX(0) translateY(100%)',
						left: '0',
						top: '100%',
						width: '3px',
						height: '100px'
					},
					'50%': {
						transform: 'translateX(-100%) translateY(0)',
						left: '0',
						top: '0',
						width: '100px',
						height: '3px'
					},
					'75%': {
						transform: 'translateX(0) translateY(-100%)',
						left: '100%',
						top: '0',
						width: '3px',
						height: '100px'
					},
					'100%': {
						transform: 'translateX(100%) translateY(0)',
						left: '100%',
						top: '100%',
						width: '100px',
						height: '3px'
					}
				},
				'saber-glow': {
					'0%': {
						boxShadow: '0 0 5px hsl(var(--primary) / 0.2), 0 0 10px hsl(var(--primary) / 0.1), 0 0 15px hsl(var(--primary) / 0.05)',
						borderColor: 'hsl(var(--primary) / 0.3)'
					},
					'50%': {
						boxShadow: '0 0 15px hsl(var(--primary) / 0.4), 0 0 25px hsl(var(--primary) / 0.3), 0 0 35px hsl(var(--primary) / 0.2)',
						borderColor: 'hsl(var(--primary) / 0.6)'
					},
					'100%': {
						boxShadow: '0 0 5px hsl(var(--primary) / 0.2), 0 0 10px hsl(var(--primary) / 0.1), 0 0 15px hsl(var(--primary) / 0.05)',
						borderColor: 'hsl(var(--primary) / 0.3)'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'snowfall': 'snowfall linear infinite',
				'glow': 'glow 2s ease-in-out infinite',
				'float': 'float 3s ease-in-out infinite',
				'rainbow': 'rainbow 4s linear infinite',
				'light-beam': 'light-beam 3s ease-in-out infinite',
				'saber-chase': 'saber-chase 3s linear infinite',
				'saber-chase-2': 'saber-chase-2 3s linear infinite',
				'saber-glow': 'saber-glow 1.5s ease-in-out infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
