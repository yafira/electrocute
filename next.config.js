const MiniCssExtractPlugin = require('mini-css-extract-plugin')

module.exports = {
	trailingSlash: true,
	compiler: {
		styledComponents: true,
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'cdn.sanity.io',
			},
		],
	},
	async rewrites() {
		return [
			{ source: '/neural-nectar', destination: 'https://neural-nectar.vercel.app' },
			{ source: '/neural-nectar/:path*', destination: 'https://neural-nectar.vercel.app/:path*' },
			{ source: '/tiny-instruments', destination: 'https://tiny-instruments.vercel.app' },
			{ source: '/tiny-instruments/:path*', destination: 'https://tiny-instruments.vercel.app/:path*' },
			{ source: '/synthwave-chimes', destination: 'https://tiny-instruments.vercel.app/chimes' },
			{ source: '/synthwave-chimes/:path*', destination: 'https://tiny-instruments.vercel.app/chimes/:path*' },
			{ source: '/punchcard', destination: 'https://punchcard-studio.vercel.app/punchcard' },
			{ source: '/punchcard/:path*', destination: 'https://punchcard-studio.vercel.app/punchcard/:path*' },
			{ source: '/altloom', destination: 'https://alt-loom.vercel.app' },
			{ source: '/altloom/:path*', destination: 'https://alt-loom.vercel.app/:path*' },
			{ source: '/tinkerthread', destination: 'https://tinkerthread.vercel.app/tinkerthread' },
			{ source: '/tinkerthread/:path*', destination: 'https://tinkerthread.vercel.app/tinkerthread/:path*' },
			{ source: '/pixel-picnic', destination: 'https://pixel-picnic.vercel.app/pixel-picnic' },
			{ source: '/pixel-picnic/:path*', destination: 'https://pixel-picnic.vercel.app/pixel-picnic/:path*' },
			{ source: '/soft-queue', destination: 'https://soft-queue-app.vercel.app' },
			{ source: '/soft-queue/:path*', destination: 'https://soft-queue-app.vercel.app/:path*' },
		]
	},
	async redirects() {
		return [
			{ source: '/fluoro', destination: 'https://www.fluoro.ink', permanent: true },
			{ source: '/fluoro/:path*', destination: 'https://www.fluoro.ink/:path*', permanent: true },
		]
	},
	webpack: (
		config,
		{ buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
	) => {
		plugins: [
			(config.module.generator.asset.publicPath = '/_next/'),
			new MiniCssExtractPlugin({
				experimentalUseImportModule: false,
			}),
		]
		return config
	},
}
