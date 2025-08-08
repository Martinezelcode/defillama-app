import { formattedNum } from '~/utils'
import { Tooltip } from '~/components/Tooltip'
import { useRouter } from 'next/router'
import { useDarkModeManager } from '~/contexts/LocalStorage'
import { memo } from 'react'
import { Icon } from '~/components/Icon'
import type { IChainOverviewData } from './types'

export const Stats = memo(function ChainStats({ metadata, chainFees, chainRevenue, chainIncentives, appRevenue, appFees, dexs }: IChainOverviewData) {
  const router = useRouter()
  const [darkMode] = useDarkModeManager()

  return (
    <div className="grid grid-cols-2 relative isolate xl:grid-cols-3 gap-2">
      {metadata.name !== 'All' && (
        <div className="bg-(--cards-bg) border border-(--cards-border) rounded-md flex flex-col gap-6 p-2 col-span-2 w-full xl:col-span-1 overflow-x-auto">
          <div className="flex flex-col gap-1">
            {chainFees?.total24h != null && (
              <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
                <Tooltip content="Total fees paid by users when using the chain" className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted">
                  Chain Fees (24h)
                </Tooltip>
                <span className="font-jetbrains ml-auto">{formattedNum(chainFees.total24h, true)}</span>
              </p>
            )}
            {chainRevenue?.total24h != null && (
              <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
                <Tooltip content="Subset of fees that the chain collects for itself" className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted">
                  Chain Revenue (24h)
                </Tooltip>
                <span className="font-jetbrains ml-auto">{formattedNum(chainRevenue.total24h, true)}</span>
              </p>
            )}
            {chainFees?.totalREV24h != null && (
              <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
                <Tooltip content="REV is the sum of chain fees and MEV tips" className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted">
                  Chain REV (24h)
                </Tooltip>
                <span className="font-jetbrains ml-auto">{formattedNum(chainFees.totalREV24h, true)}</span>
              </p>
            )}
            {chainIncentives?.emissions24h != null && (
              <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
                <Tooltip content="Tokens allocated to users through liquidity mining or incentive schemes, typically as part of governance or reward mechanisms." className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted">
                  Token Incentives (24h)
                </Tooltip>
                <span className="font-jetbrains ml-auto">
                  {formattedNum(chainIncentives.emissions24h, true)}
                </span>
              </p>
            )}
            {appRevenue?.total24h != null && appRevenue.total24h > 1e3 && (
              <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
                <Tooltip content="Total revenue earned by the apps on the chain. Excludes stablecoins, liquid staking apps, and gas fees." className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted">
                  App Revenue (24h)
                </Tooltip>
                <span className="font-jetbrains ml-auto">{formattedNum(appRevenue.total24h, true)}</span>
              </p>
            )}
            {appFees?.total24h != null && appFees.total24h > 1e3 && (
              <p className="group flex flex-wrap justify-start gap-4 border-b border-(--cards-border) last:border-none py-1">
                <Tooltip content="Total fees paid by users when using the apps on the chain. Excludes stablecoins, liquid staking apps, and gas fees." className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted">
                  App Fees (24h)
                </Tooltip>
                <span className="font-jetbrains ml-auto">{formattedNum(appFees.total24h, true)}</span>
              </p>
            )}
            {dexs?.total24h != null && (
              <details className="group">
                <summary className="flex flex-wrap justify-start gap-4 border-b border-(--cards-border) group-open:font-semibold group-open:border-none group-last:border-none py-1">
                  <Tooltip content={metadata.name === 'All' ? 'Sum of volume on all DEXs on all chains' : 'Sum of volume on all DEXs on the chain'} className="text-[#545757] dark:text-[#cccccc] underline decoration-dotted">
                    DEXs Volume (24h)
                  </Tooltip>
                  <Icon name="chevron-down" height={16} width={16} className="group-open:rotate-180 transition-transform duration-100 relative top-[2px] -ml-3" />
                  <span className="font-jetbrains ml-auto">{formattedNum(dexs.total24h, true)}</span>
                </summary>
                <div className="flex flex-col mb-3">
                  {dexs.total7d != null && (
                    <p className="flex flex-wrap justify-stat gap-4 border-b border-dashed border-(--cards-border) last:border-none py-1">
                      <span className="text-[#545757] dark:text-[#cccccc]">Volume (7d)</span>
                      <span className="font-jetbrains ml-auto">{formattedNum(dexs.total7d, true)}</span>
                    </p>
                  )}
                  {dexs.change_7dover7d != null && (
                    <p className="flex flex-wrap justify-stat gap-4 border-b border-dashed border-(--cards-border) last:border-none py-1">
                      <span className="text-[#545757] dark:text-[#cccccc]">Weekly Change</span>
                      <span className={`font-jetbrains ml-auto ${dexs.change_7dover7d >= 0 ? 'text-(--pct-green)' : 'text-(--pct-red)'}`}>
                        {`${dexs.change_7dover7d >= 0 ? '+' : ''}${dexs.change_7dover7d}%`}
                      </span>
                    </p>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>
      )}
    </div>
  )
})

