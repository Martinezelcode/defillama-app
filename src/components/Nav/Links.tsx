import { ReactNode } from 'react'
import { Icon } from '~/components/Icon'

export interface IMainLink {
	name: string
	path: string
	newTag?: boolean
}

interface IFooterLink {
	name: string
	path: string
	external?: boolean
	newTag?: boolean
	referrer?: boolean
	icon?: ReactNode
}

export interface IButtonLink {
	name: string
	onClick: () => void
	icon?: ReactNode
}

export interface ILinks {
	[key: string]: {
		main: Array<IMainLink>
		tools: Array<IFooterLink | IButtonLink>
		footer: Array<IFooterLink | IButtonLink>
		icon: ReactNode
		newTag?: boolean
	}
}

export const toolsLinks: Array<IFooterLink | IButtonLink> = [
	   {
		   name: 'Zora',
		   path: '/zora',
		   external: false,
		   icon: <img src="/icons/zora.svg" alt="Zora" className="w-4 h-4" />
	   },
	   {
		   name: 'Base',
		   path: '/base',
		   external: false,
		   icon: <img src="/icons/base.svg" alt="Base" className="w-4 h-4" />
	   },
	   {
		   name: 'Farcaster',
		   path: '/farcaster',
		   external: false,
		   icon: <img src="/icons/farcaster.svg" alt="Farcaster" className="w-4 h-4" />
	   },
	   {
		   name: 'Support',
		   path: '/support',
		   external: false,
		   newTag: true,
		   icon: <Icon name="help-circle" height={16} width={16} />
	   },
	   {
		   name: 'List Your Project',
		   path: 'https://docs.llama.fi/list-your-project/submit-a-project',
		   external: true,
		   icon: <Icon name="file-plus" height={16} width={16} />
	   }
]

const footerLinks: Array<IFooterLink | IButtonLink> = [
	   {
		   name: 'About / Contact',
		   path: '/about',
		   icon: <Icon name="users" height={16} width={16} />
	   },
	   {
		   name: 'Twitter',
		   path: 'https://twitter.com/creatorsgraph',
		   external: true,
		   icon: <Icon name="twitter" height={16} width={16} />
	   },
	   {
		   name: 'Discord',
		   path: 'https://discord.defillama.com',
		   external: true,
		   icon: <Icon name="chat" height={16} width={16} />
	   },
	   {
		   name: 'Github',
		   path: 'https://github.com/givestation',
		   external: true,
		   icon: <Icon name="chat" height={16} width={16} />
	   }
]

export const toolsAndFooterLinks = {
	tools: toolsLinks,
	footer: footerLinks
}

export const commonLinks = {
	main: [
		{ name: 'Overview', path: '/', icon: <Icon name="bar-chart-2" height={16} width={16} /> },
		{ name: 'Zora', path: '/zora', icon: <img src="/icons/chainlink.svg" alt="Zora" style={{width:16,height:16}} /> },
		{ name: 'Farcaster', path: '/farcaster', icon: <Icon name="chat" height={16} width={16} /> },
		{ name: 'Base', path: '/base', icon: <Icon name="database" height={16} width={16} /> },
		{ name: 'LivePeer', path: '/livepeer', icon: <Icon name="activity" height={16} width={16} /> },
		{ name: 'Twitter', path: '/twitter', icon: <Icon name="twitter" height={16} width={16} /> },
		{ name: 'Twitch', path: '/twitch', icon: <img src="https://static.twitchcdn.net/assets/favicon-32-e29e246c157142c94346.png" alt="Twitch" style={{width:16,height:16}} /> },
		{ name: 'TikTok', path: '/tiktok', icon: <img src="https://upload.wikimedia.org/wikipedia/commons/6/69/TikTok_logo.svg" alt="TikTok" style={{width:16,height:16}} /> },
		{ name: 'Kick', path: '/kick', icon: <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Kick.com_logo.svg" alt="Kick" style={{width:16,height:16}} /> }
	],
	tools: toolsLinks,
	footer: footerLinks,
	icon: <Icon name="bar-chart-2" height={16} width={16} />
} as const

export const linksWithNoSubMenu: Array<IMainLink> = [
	{ name: 'Overview', path: '/' },
	{ name: 'Chains', path: '/chains' },
	{ name: 'Directory', path: '/directory' }
]

export const navLinks: ILinks = {
	'DeFi': {
		main: [
			{ name: 'Overview', path: '/' },
			{ name: 'Chains', path: '/chains' },
			{ name: 'Directory', path: '/directory' },
			{ name: 'Yields', path: '/yields' },
			{ name: 'Bridges', path: '/bridges' },
			{ name: 'Fees', path: '/fees' }
		],
		tools: toolsLinks,
		footer: footerLinks,
		icon: <Icon name="bar-chart-2" height={16} width={16} />
	},
	'Yields': {
		main: [
			{ name: 'Overview', path: '/yields' },
			{ name: 'Watchlist', path: '/yields/watchlist' },
			{ name: 'Portfolio', path: '/yields/portfolio' }
		],
		tools: toolsLinks,
		footer: footerLinks,
		icon: <Icon name="pie-chart" height={16} width={16} />
	}
}
