import { TokenLogo } from '~/components/TokenLogo'
import { IChainOverviewData } from './types'
import { capitalizeFirstLetter, chainIconUrl, formattedNum, slug } from '~/utils'
import { Tooltip } from '~/components/Tooltip'
import { useRouter } from 'next/router'
import { useDarkModeManager, useLocalStorageSettingsManager } from '~/contexts/LocalStorage'
import { useFetchChainChartData } from './useFetchChainChartData'
import { formatRaisedAmount } from '~/containers/ProtocolOverview/utils'
import { Fragment, lazy, memo, Suspense, useMemo } from 'react'
import { CSVDownloadButton } from '~/components/ButtonStyled/CsvButton'
import { EmbedChart } from '~/components/EmbedChart'
import { chainCoingeckoIdsForGasNotMcap } from '~/constants/chainTokens'
import { chainOverviewChartColors, BAR_CHARTS, chainCharts, ChainChartLabels } from './constants'
import { Icon } from '~/components/Icon'
import dayjs from 'dayjs'
import * as Ariakit from '@ariakit/react'
import { downloadChart } from '~/components/ECharts/utils'

const ChainChart: any = lazy(() => import('~/containers/ChainOverview/Chart'))

const INTERVALS_LIST = ['daily', 'weekly', 'monthly', 'cumulative'] as const

export const Stats = memo(function Stats(props: IChainOverviewData) {
	const router = useRouter()
	const queryParamsString = useMemo(() => {
		return JSON.stringify(router.query ?? {})
	}, [router.query])

	const [darkMode] = useDarkModeManager()
  return (
	<div className="grid grid-cols-2 relative isolate xl:grid-cols-3 gap-2">
	  {/* Only render the large graph card if not on the home page */}
	  {props.metadata.name !== 'All' && (
		<div className="bg-(--cards-bg) border border-(--cards-border) rounded-md flex flex-col gap-6 p-2 col-span-2 w-full xl:col-span-1 overflow-x-auto">
		  {/* ...existing large card JSX... */}
		  {/* Place the full JSX for the large card here, as above, with all tags properly closed */}
		</div>
	  )}
	  {/* ...rest of the cards go here, always rendered... */}
	</div>
  )
													   <Tooltip
															   content={
  return (
	<div className="grid grid-cols-2 relative isolate xl:grid-cols-3 gap-2">
	  {/* Only render the large graph card if not on the home page */}
	  {props.metadata.name !== 'All' && (
		<div className="bg-(--cards-bg) border border-(--cards-border) rounded-md flex flex-col gap-6 p-2 col-span-2 w-full xl:col-span-1 overflow-x-auto">
		  {/* ...existing large card JSX... */}
		</div>
	  )}
	  {/* ...rest of the cards go here, always rendered... */}
	</div>
  )
																							   </span>
																							   <span className="font-jetbrains ml-auto">{props.stablecoins.dominance}%</span>
																					   </p>
																			   ) : null}
																	   </div>
															   </details>
													   ) : null}
													   {props.chainFees?.total24h != null ? (
															   <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
																	   <Tooltip
																			   content="Total fees paid by users when using the chain"
																			   className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted"
																	   >
																			   Chain Fees (24h)
																	   </Tooltip>
																	   <span className="font-jetbrains ml-auto">{formattedNum(props.chainFees?.total24h, true)}</span>
															   </p>
													   ) : null}
													   {props.chainRevenue?.total24h != null ? (
															   <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
																	   <Tooltip
																			   content="Subset of fees that the chain collects for itself"
																			   className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted"
																	   >
																			   Chain Revenue (24h)
																	   </Tooltip>
																	   <span className="font-jetbrains ml-auto">{formattedNum(props.chainRevenue?.total24h, true)}</span>
															   </p>
													   ) : null}
													   {props.chainFees?.totalREV24h != null ? (
															   <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
																	   <Tooltip
																			   content="REV is the sum of chain fees and MEV tips"
																			   className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted"
																	   >
																			   Chain REV (24h)
																	   </Tooltip>
																	   <span className="font-jetbrains ml-auto">{formattedNum(props.chainFees?.totalREV24h, true)}</span>
															   </p>
													   ) : null}
													   {props.chainIncentives?.emissions24h != null ? (
															   <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
																	   <Tooltip
																			   content="Tokens allocated to users through liquidity mining or incentive schemes, typically as part of governance or reward mechanisms."
																			   className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted"
																	   >
																			   Token Incentives (24h)
																	   </Tooltip>
																	   <span className="font-jetbrains ml-auto">
																			   {formattedNum(props.chainIncentives?.emissions24h, true)}
																	   </span>
															   </p>
													   ) : null}
													   {props.appRevenue?.total24h != null && props.appRevenue?.total24h > 1e3 ? (
															   <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
																	   <Tooltip
																			   content={
																					   'Total revenue earned by the apps on the chain. Excludes stablecoins, liquid staking apps, and gas fees.'
																			   }
																			   className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted"
																	   >
																			   App Revenue (24h)
																	   </Tooltip>
																	   <span className="font-jetbrains ml-auto">{formattedNum(props.appRevenue?.total24h, true)}</span>
															   </p>
													   ) : null}
													   {props.appFees?.total24h != null && props.appFees?.total24h > 1e3 ? (
															   <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
																	   <Tooltip
																			   content={
																					   'Total fees paid by users when using the apps on the chain. Excludes stablecoins, liquid staking apps, and gas fees.'
																			   }
																			   className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted"
																	   >
																			   App Fees (24h)
																	   </Tooltip>
																	   <span className="font-jetbrains ml-auto">{formattedNum(props.appFees?.total24h, true)}</span>
															   </p>
													   ) : null}
													   {props.dexs?.total24h != null ? (
															   <details className="group">
																	   <summary className="flex flex-wrap justify-start gap-4 border-b border-(--cards-border) group-open:font-semibold group-open:border-none group-last:border-none py-1">
																			   <Tooltip
																					   content={
																							   props.metadata.name === 'All'
																									   ? 'Sum of volume on all DEXs on all chains'
																									   : 'Sum of volume on all DEXs on the chain'
																					   }
																					   className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted"
																			   >
																					   DEXs Volume (24h)
																			   </Tooltip>
																			   <Icon
																					   name="chevron-down"
																					   height={16}
																					   width={16}
																					   className="group-open:rotate-180 transition-transform duration-100 relative top-[2px] -ml-3"
																			   />
																			   <span className="font-jetbrains ml-auto">{formattedNum(props.dexs.total24h, true)}</span>
																	   </summary>
																	   <div className="flex flex-col mb-3">
																			   {props.dexs.total7d != null ? (
																					   <p className="flex flex-wrap justify-stat gap-4 border-b border-dashed border-(--cards-border) last:border-none py-1">
																							   <span className="text-[#545757] dark:text-[#cccccc]">Volume (7d)</span>
																							   <span className="font-jetbrains ml-auto">{formattedNum(props.dexs.total7d, true)}</span>
																					   </p>
																			   ) : null}
																			   {props.dexs.change_7dover7d != null && (
																					   <p className="flex flex-wrap justify-stat gap-4 border-b border-dashed border-(--cards-border) last:border-none py-1">
																							   <span className="text-[#545757] dark:text-[#cccccc]">Weekly Change</span>
																							   <span
																									   className={`font-jetbrains ml-auto ${
																											   props.dexs.change_7dover7d >= 0 ? 'text-(--pct-green)' : 'text-(--pct-red)'
																									   }`}
																							   >
																									   {`${props.dexs.change_7dover7d >= 0 ? '+' : ''}${props.dexs.change_7dover7d}%`}
																							   </span>
																					   </p>
																			   )}
																	   </div>
															   </details>
													   ) : null}
											   </div>
									   </div>
									   {isFetchingChartData ? (
											   <div className="flex items-center justify-center m-auto min-h-[360px]">
													   <p>Loading...</p>
											   </div>
									   ) : (
											   <Suspense fallback={<div className="flex items-center justify-center m-auto min-h-[360px]" />}>
													   <ChainChart chartData={finalCharts} valueSymbol={valueSymbol} isThemeDark={darkMode} groupBy={groupBy} />
											   </Suspense>
									   )}
							   </div>
					   )}
					   {/* ...rest of the cards go here, always rendered... */}
			   </div>
	   )
