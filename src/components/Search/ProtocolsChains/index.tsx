import { useRouter } from 'next/router'
import { DesktopSearch } from '~/components/Search/Base/Desktop'
import { IBaseSearchProps, ICommonSearchProps, SETS } from '../types'
import { useInstantSearch, useSearchBox } from 'react-instantsearch'
import { SearchV2 } from '../InstantSearch'
import { useIsClient } from '~/hooks'
import { useCallback, useMemo, useState } from 'react'
import { tvlOptions } from '~/components/Filters/options'
import { useProtocolsFilterState } from '~/components/Filters/useProtocolFilterState'
import { Select } from '~/components/Select'
import { Icon } from '~/components/Icon'
import { useDarkModeManager } from '~/contexts/LocalStorage'

interface IProtocolsChainsSearch extends ICommonSearchProps {
	includedSets?: SETS[]
	customPath?: IBaseSearchProps['customPath']
	options?: { name: string; key: string }[]
	hideFilters?: boolean
}

const empty = []

export const ProtocolsChainsSearch = ({ hideFilters, ...props }: IProtocolsChainsSearch) => {
	const isClient = useIsClient()

	if (!isClient) {
		return <DesktopSearch {...props} data={empty} loading={true} filters={hideFilters ? null : <></>} />
	}

	return (
		<span className="hidden lg:block min-h-[32px]">
			<SearchV2 indexName="protocols">
				<Search {...props} hideFilters={hideFilters} />
			</SearchV2>
		</span>
	)
}

const Search = ({ hideFilters = false, options, ...props }: IProtocolsChainsSearch) => {
	const { refine } = useSearchBox()

	const { results, status } = useInstantSearch({ catchError: true })

	const onSearchTermChange = useCallback(
		(value: string) => {
			refine(value)
		},
		[refine]
	)

	const sortedResults = results.hits.sort((a, b) => {
		if (a.deprecated && !b.deprecated) {
			return 1
		}
		if (b.deprecated && !a.deprecated) {
			return -1
		}
		return 0
	})

	const memoizedFilters = useMemo(
		() => (hideFilters || (options && options.length === 0) ? null : <TvlOptions options={options} />),
		[hideFilters, options]
	)

	return (
		<>
			<DesktopSearch
				{...props}
				data={sortedResults}
				loading={status !== 'idle'}
				filters={memoizedFilters}
				onSearchTermChange={onSearchTermChange}
				skipSearching
			/>
		</>
	)
}

const TvlOptions = ({ options }: { options?: { name: string; key: string }[] }) => {
	const [isConnected, setIsConnected] = useState(false)
	const [darkMode, toggleDarkMode] = useDarkModeManager()

	const handleConnect = async () => {
		// Add your wallet connection logic here
		setIsConnected(!isConnected) // Toggle for demo, replace with actual wallet connection
	}

	return (
		<div className="flex items-center gap-4">
			<button
				onClick={toggleDarkMode}
				className="flex items-center gap-2"
			>
				<Icon
					name="sun"
					height={20}
					width={20}
					data-active={!darkMode}
					className="opacity-40 data-[active=true]:opacity-80 hover:opacity-100"
				/>
				<span>{' / '}</span>
				<Icon
					name="moon"
					height={20}
					width={20}
					data-active={darkMode}
					className="opacity-40 data-[active=true]:opacity-80 hover:opacity-100"
				/>
			</button>
			<button
				onClick={handleConnect}
				className="flex items-center gap-2 py-2 px-3 text-xs rounded-md cursor-pointer flex-nowrap bg-[#E2E2E2] dark:bg-[#181A1C] hover:bg-opacity-80 transition-colors"
			>
				{isConnected ? 'Connected' : 'Connect Wallet'}
			</button>
		</div>
	)
}
