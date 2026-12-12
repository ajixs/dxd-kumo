<script>
  // Trading dashboard example. Dark by default because this is a long-session
  // trading surface where price marks need to sit above the background; the
  // theme toggle still works in both directions.
  //
  // Every value is simulated. Orders, cash, and positions update locally only.
  // The page is deliberately a separate entry (`/trading.html`) so it can be
  // judged as an app screen, not as a documentation demo.
  import Sidebar from '../custom/sidebar-compound.js';
  import Icon from '../custom/Icon.svelte';
  import Button from '../custom/Button.svelte';
  import Badge from '../custom/Badge.svelte';
  import LayerCard from '../custom/LayerCard.svelte';
  import PageHeader from '../custom/PageHeader.svelte';
  import Breadcrumbs from '../custom/breadcrumbs-compound.js';
  import Input from '../custom/Input.svelte';
  import Table from '../custom/table-compound.js';
  import TradingNav from './TradingNav.svelte';
  import {
    INSTRUMENTS,
    INITIAL_POSITIONS,
    INITIAL_ORDERS,
    TRADING_TIMEFRAMES,
    TIMEFRAME_LABELS,
    buildMarketSeries,
    buildOrderBook,
  } from './trading-data.js';

  const instruments = INSTRUMENTS;
  const initialPositions = INITIAL_POSITIONS;
  const initialOrders = INITIAL_ORDERS;
  const timeframes = TRADING_TIMEFRAMES;
  const xLabelsByFrame = TIMEFRAME_LABELS;

  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });

  let selectedSymbol = $state('BTC-USD');
  let timeframe = $state('1m');
  let chartType = $state('line');
  let chartExpanded = $state(false);
  let query = $state('');
  let activeSection = $state('overview');
  let side = $state('buy');
  let orderType = $state('market');
  let quantity = $state('0.10');
  let limitPrice = $state(String(instruments[0].price.toFixed(instruments[0].digits)));
  let ticketMessage = $state('');
  let ticketError = $state(false);
  let positionMessage = $state('');
  let orderMessage = $state('');
  let cash = $state(25000);
  let positions = $state(initialPositions.map((position) => ({ ...position })));
  let orders = $state(initialOrders.map((order) => ({ ...order })));
  let nextOrderId = 1043;
  let mainScroll = $state(null);
  let mode = $state(
    typeof localStorage !== 'undefined' && localStorage.getItem('kumo-mode') === 'light' ? 'light' : 'dark'
  );

  const selected = $derived(instruments.find((instrument) => instrument.symbol === selectedSymbol) ?? instruments[0]);
  const filteredInstruments = $derived.by(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return instruments;
    return instruments.filter((instrument) =>
      `${instrument.symbol} ${instrument.name}`.toLowerCase().includes(needle)
    );
  });
  const selectedPosition = $derived(positions.find((position) => position.symbol === selected.symbol));
  const unitPrice = $derived(orderType === 'limit' ? Number(limitPrice) || 0 : selected.price);
  const estimatedTotal = $derived((Number(quantity) || 0) * unitPrice);
  const positionValue = $derived(
    positions.reduce((sum, position) => sum + position.qty * priceOf(position.symbol), 0)
  );
  const equity = $derived(cash + positionValue);
  const unrealized = $derived(
    positions.reduce((sum, position) => sum + (priceOf(position.symbol) - position.entry) * position.qty, 0)
  );
  const marketSeries = $derived(buildMarketSeries(selected, timeframe));
  const chartValues = $derived(marketSeries.map((candle) => candle.close));
  const chart = $derived.by(() => {
    const candles = marketSeries;
    const boundsSource =
      chartType === 'candle' ? candles.flatMap((candle) => [candle.high, candle.low]) : chartValues;
    const min = Math.min(...boundsSource);
    const max = Math.max(...boundsSource);
    const pad = (max - min) * 0.08 || 1;
    const lo = min - pad;
    const hi = max + pad;
    const width = 640;
    const height = 220;
    const yFor = (value) => height - 8 - ((value - lo) / (hi - lo)) * (height - 16);
    const points = chartValues.map((value, index) => [
      (index / (chartValues.length - 1)) * width,
      yFor(value),
    ]);
    const line = points
      .map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(' ');
    const candleWidth = width / candles.length;
    const candleShapes = candles.map((candle, index) => {
      const openY = yFor(candle.open);
      const closeY = yFor(candle.close);
      return {
        x: candleWidth * (index + 0.5),
        bodyX: candleWidth * index + candleWidth * 0.2,
        bodyW: Math.max(2, candleWidth * 0.6),
        bodyY: Math.min(openY, closeY),
        bodyH: Math.max(1, Math.abs(closeY - openY)),
        highY: yFor(candle.high),
        lowY: yFor(candle.low),
        up: candle.close >= candle.open,
      };
    });
    return {
      line,
      area: `${line} L${width} ${height} L0 ${height} Z`,
      lo,
      hi,
      candles: candleShapes,
      color: selected.change >= 0 ? 'text-kumo-success' : 'text-kumo-danger',
    };
  });
  const book = $derived(buildOrderBook(selected));

  $effect(() => {
    document.documentElement.dataset.mode = mode;
    try {
      localStorage.setItem('kumo-mode', mode);
    } catch {}
  });

  $effect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = chartExpanded ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  });

  function priceOf(symbol) {
    return instruments.find((instrument) => instrument.symbol === symbol)?.price ?? 0;
  }

  function digitsOf(symbol) {
    return instruments.find((instrument) => instrument.symbol === symbol)?.digits ?? 2;
  }

  function formatPrice(value, digits = 2) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(value);
  }

  function formatAxis(value, digits, range) {
    if (range < 1000) {
      if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(2)}K`;
      return formatPrice(value, digits);
    }
    if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(1)}K`;
    return formatPrice(value, digits);
  }

  function formatQty(value) {
    return Number(value).toLocaleString('en-US', { maximumFractionDigits: 4 });
  }

  function signedPercent(value) {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  }

  function openChart() {
    chartExpanded = true;
    requestAnimationFrame(() =>
      document.querySelector('[aria-label="Close full-screen chart"]')?.focus()
    );
  }

  function closeChart() {
    chartExpanded = false;
    requestAnimationFrame(() => document.querySelector('[aria-label="Expand chart"]')?.focus());
  }

  function selectInstrument(instrument) {
    selectedSymbol = instrument.symbol;
    limitPrice = instrument.price.toFixed(instrument.digits);
    ticketMessage = '';
    ticketError = false;
  }

  function setTimeframe(frame) {
    timeframe = frame;
  }

  function goTo(section) {
    activeSection = section;
    const target = document.getElementById(`trade-${section}`);
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function pickBookPrice(price) {
    orderType = 'limit';
    limitPrice = price.toFixed(selected.digits);
    ticketMessage = '';
    ticketError = false;
  }

  function fail(text) {
    ticketMessage = text;
    ticketError = true;
  }

  function submitOrder() {
    ticketMessage = '';
    ticketError = false;
    const qty = Number(quantity);
    const price = orderType === 'limit' ? Number(limitPrice) : selected.price;

    if (!Number.isFinite(qty) || qty <= 0) {
      fail('Enter a quantity greater than zero.');
      return;
    }
    if (!Number.isFinite(price) || price <= 0) {
      fail('Enter a valid limit price.');
      return;
    }

    if (orderType === 'limit') {
      orders = [
        {
          id: `ORD-${nextOrderId++}`,
          symbol: selected.symbol,
          side: side === 'buy' ? 'Buy' : 'Sell',
          type: 'Limit',
          qty,
          price,
        },
        ...orders,
      ];
      ticketMessage = `${side === 'buy' ? 'Buy' : 'Sell'} limit order for ${formatQty(qty)} ${selected.symbol} is working (demo).`;
      return;
    }

    if (side === 'buy') {
      const cost = qty * price;
      if (cost > cash) {
        fail(`Not enough demo cash. Available ${money.format(cash)}.`);
        return;
      }
      cash -= cost;
      const existing = positions.find((position) => position.symbol === selected.symbol);
      if (existing) {
        existing.entry = (existing.entry * existing.qty + cost) / (existing.qty + qty);
        existing.qty += qty;
      } else {
        positions = [...positions, { symbol: selected.symbol, qty, entry: price }];
      }
      ticketMessage = `Bought ${formatQty(qty)} ${selected.symbol} at ${formatPrice(price, selected.digits)} (demo).`;
      return;
    }

    const existing = positions.find((position) => position.symbol === selected.symbol);
    if (!existing || existing.qty < qty) {
      fail(`You hold ${formatQty(existing?.qty ?? 0)} ${selected.symbol}. Reduce the quantity.`);
      return;
    }
    cash += qty * price;
    existing.qty -= qty;
    if (existing.qty <= 0) {
      positions = positions.filter((position) => position !== existing);
    }
    ticketMessage = `Sold ${formatQty(qty)} ${selected.symbol} at ${formatPrice(price, selected.digits)} (demo).`;
  }

  function closePosition(position) {
    const mark = priceOf(position.symbol);
    cash += position.qty * mark;
    positions = positions.filter((item) => item !== position);
    positionMessage = `Closed ${formatQty(position.qty)} ${position.symbol} at ${formatPrice(mark, digitsOf(position.symbol))} (demo).`;
  }

  function cancelOrder(order) {
    orders = orders.filter((item) => item !== order);
    orderMessage = `Canceled ${order.id}.`;
  }

  function resetDemo() {
    cash = 25000;
    positions = initialPositions.map((position) => ({ ...position }));
    orders = initialOrders.map((order) => ({ ...order }));
    selectedSymbol = 'BTC-USD';
    timeframe = '1m';
    side = 'buy';
    orderType = 'market';
    quantity = '0.10';
    limitPrice = String(instruments[0].price.toFixed(instruments[0].digits));
    query = '';
    nextOrderId = 1043;
    ticketMessage = '';
    ticketError = false;
    positionMessage = '';
    orderMessage = '';
    activeSection = 'overview';
    mainScroll?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleTheme() {
    mode = mode === 'dark' ? 'light' : 'dark';
  }
</script>

{#snippet logoMark()}
  <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-kumo-brand text-white">
    <Icon name="chart-line" size={16} />
  </span>
{/snippet}
{#snippet refreshIcon()}<Icon name="refresh" size={16} />{/snippet}

{#snippet priceChart(large)}
  <LayerCard class={large ? 'flex h-full flex-col p-4' : 'p-4'}>
    <div class="flex flex-wrap items-start justify-between gap-2">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <h2 class="text-sm font-semibold text-kumo-default">{selected.symbol}</h2>
          <Badge variant={selected.change >= 0 ? 'success' : 'error'}>
            {signedPercent(selected.change)}
          </Badge>
        </div>
        <p class="mt-0.5 text-xs text-kumo-subtle">
          {selected.name} · {formatPrice(selected.price, selected.digits)}
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-1" role="group" aria-label="Chart controls">
        {#each timeframes as frame (frame)}
          <Button
            variant={timeframe === frame ? 'outline' : 'ghost'}
            size="xs"
            aria-pressed={timeframe === frame}
            onclick={() => setTimeframe(frame)}
          >
            {frame}
          </Button>
        {/each}
        <span class="mx-1 hidden h-4 w-px bg-kumo-line sm:block"></span>
        <Button
          variant={chartType === 'line' ? 'outline' : 'ghost'}
          size="xs"
          aria-pressed={chartType === 'line'}
          onclick={() => (chartType = 'line')}
        >
          Line
        </Button>
        <Button
          variant={chartType === 'candle' ? 'outline' : 'ghost'}
          size="xs"
          aria-pressed={chartType === 'candle'}
          onclick={() => (chartType = 'candle')}
        >
          Candles
        </Button>
        {#if large}
          <Button
            variant="ghost"
            size="xs"
            aria-label="Close full-screen chart"
            onclick={closeChart}
          >
            <Icon name="x" size={16} />
          </Button>
        {:else}
          <Button
            variant="ghost"
            size="xs"
            aria-label="Expand chart"
            onclick={openChart}
          >
            <Icon name="arrow-square-out" size={16} />
          </Button>
        {/if}
      </div>
    </div>

    <div class={large ? 'mt-4 flex min-h-0 flex-1 gap-2' : 'mt-4 flex gap-2'}>
      <div class="flex flex-col justify-between py-0.5 text-right text-[10px] text-kumo-subtle" aria-hidden="true">
        <span>{formatAxis(chart.hi, selected.digits, chart.hi - chart.lo)}</span>
        <span>{formatAxis((chart.hi + chart.lo) / 2, selected.digits, chart.hi - chart.lo)}</span>
        <span>{formatAxis(chart.lo, selected.digits, chart.hi - chart.lo)}</span>
      </div>
      <svg
        viewBox="0 0 640 220"
        class={large ? 'h-[calc(100dvh-280px)] min-h-[320px] min-w-0 flex-1' : 'h-56 min-w-0 flex-1'}
        preserveAspectRatio="none"
        role="img"
        aria-label="{selected.symbol} {chartType === 'candle' ? 'candlestick' : 'line'} chart, {timeframe} timeframe"
      >
        <defs>
          <linearGradient
            id={large ? 'trading-price-area-full' : 'trading-price-area'}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stop-color="currentColor" stop-opacity="0.26" />
            <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
          </linearGradient>
        </defs>
        {#each [20, 80, 140, 200] as y}
          <line x1="0" y1={y} x2="640" y2={y} stroke="var(--color-kumo-hairline)" stroke-width="1" stroke-dasharray="4 4" />
        {/each}
        {#if chartType === 'candle'}
          {#each chart.candles as candle, index (index)}
            <g class={candle.up ? 'text-kumo-success' : 'text-kumo-danger'}>
              <line
                x1={candle.x}
                y1={candle.highY}
                x2={candle.x}
                y2={candle.lowY}
                stroke="currentColor"
                stroke-width="1.1"
              />
              <rect
                x={candle.bodyX}
                y={candle.bodyY}
                width={candle.bodyW}
                height={candle.bodyH}
                fill="currentColor"
                rx="0.8"
              />
            </g>
          {/each}
        {:else}
          <path
            d={chart.area}
            fill={`url(#${large ? 'trading-price-area-full' : 'trading-price-area'})`}
          />
          <path
            d={chart.line}
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class={chart.color}
          />
        {/if}
      </svg>
    </div>

    <div class="mt-1 flex justify-between pl-8 text-[10px] font-medium text-kumo-subtle">
      {#each xLabelsByFrame[timeframe] as label (label)}
        <span>{label}</span>
      {/each}
    </div>

    <div class="mt-3 flex flex-wrap justify-between gap-2 border-t border-kumo-line pt-3 text-xs">
      <span class="text-kumo-subtle">Low <span class="tabular-nums text-kumo-default">{formatPrice(selected.low, selected.digits)}</span></span>
      <span class="text-kumo-subtle">High <span class="tabular-nums text-kumo-default">{formatPrice(selected.high, selected.digits)}</span></span>
      <span class="text-kumo-subtle">Volume <span class="tabular-nums text-kumo-default">{selected.volume}</span></span>
    </div>
  </LayerCard>
{/snippet}

<div data-trading-dashboard class="not-prose relative h-dvh w-full overflow-hidden bg-kumo-base">
  <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
    <Sidebar>
      <Sidebar.Header class="group-data-[state=collapsed]/sidebar:px-2">
        <a
          href="/trading.html"
          class="flex min-w-0 items-center gap-2 rounded-md group-data-[state=collapsed]/sidebar:justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand"
          aria-label="Kumo Trade home"
        >
          {@render logoMark()}
          <span class="truncate text-sm font-semibold text-kumo-default group-data-[state=collapsed]/sidebar:hidden">
            Kumo <span class="font-normal text-kumo-subtle">Trade</span>
          </span>
        </a>
      </Sidebar.Header>

      <Sidebar.Content>
        <TradingNav active={activeSection} onNavigate={goTo} />
      </Sidebar.Content>

      <Sidebar.Footer>
        <div class="flex w-full min-w-0 items-center gap-2 group-data-[state=collapsed]/sidebar:justify-center">
          <div class="flex min-w-0 flex-1 items-center gap-2 group-data-[state=collapsed]/sidebar:hidden">
            <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-kumo-fill text-kumo-subtle" aria-hidden="true">
              <Icon name="user" size={16} />
            </span>
            <div class="min-w-0 flex-1 leading-tight">
              <p class="truncate text-xs font-medium text-kumo-default">Demo account</p>
              <p class="truncate text-[11px] text-kumo-subtle">Paper trading</p>
            </div>
          </div>
          <Sidebar.Trigger class="shrink-0" />
        </div>
      </Sidebar.Footer>
    </Sidebar>

    <main class="flex min-w-0 flex-1 flex-col overflow-hidden bg-kumo-recessed">
      <div class="flex h-[58px] shrink-0 items-center gap-2 border-b border-kumo-line bg-kumo-base px-3 sm:px-4">
        <Sidebar.Trigger class="md:hidden" />
        <a href="/trading.html" class="flex items-center gap-2 rounded-md md:hidden" aria-label="Kumo Trade home">
          {@render logoMark()}
          <span class="hidden text-sm font-semibold text-kumo-default sm:inline">Kumo Trade</span>
        </a>

        <span class="shrink-0 text-xs font-medium text-kumo-subtle">Search</span>
        <Input
          size="base"
          class="h-8 min-w-0 flex-1 max-w-xs text-sm"
          aria-label="Search symbols"
          placeholder="Symbol or name"
          bind:value={query}
          onkeydown={(event) => {
            if (event.key === 'Enter' && filteredInstruments[0]) selectInstrument(filteredInstruments[0]);
          }}
        />

        <div class="ml-auto flex shrink-0 items-center gap-2">
          <span class="hidden text-xs text-kumo-subtle sm:inline">
            Equity <span class="font-medium tabular-nums text-kumo-default">{money.format(equity)}</span>
          </span>
          <Button
            variant="ghost"
            shape="square"
            size="sm"
            aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            onclick={toggleTheme}
          >
            <Icon name={mode === 'dark' ? 'sun' : 'moon'} size={16} />
          </Button>
        </div>
      </div>

      <div class="min-h-0 flex-1 overflow-y-auto" bind:this={mainScroll}>
        <div id="trade-overview">
          {#snippet crumbs()}
            <Breadcrumbs>
              <Breadcrumbs.Link href="/trading.html">Trading</Breadcrumbs.Link>
              <Breadcrumbs.Separator />
              <Breadcrumbs.Current>Desk</Breadcrumbs.Current>
            </Breadcrumbs>
          {/snippet}

          <PageHeader
            class="pr-3 [&>div]:flex-wrap [&>div]:gap-y-2 [&>div:first-child]:pl-3 [&_h1]:text-2xl md:[&_h1]:text-3xl"
            breadcrumbs={crumbs}
            title="Trading desk"
            description="Simulated market data. Orders, balances, and positions update locally. Not investment advice."
          >
            <Badge variant="warning" appearance="dot">Paper trading</Badge>
            <Button variant="secondary" size="sm" icon={refreshIcon} onclick={resetDemo}>
              Reset demo
            </Button>
          </PageHeader>

          <div class="p-4 pt-0">
            <LayerCard class="grid overflow-hidden sm:grid-cols-3">
              <div class="p-4 border-b border-kumo-line sm:border-b-0 sm:border-r">
                <p class="text-xs font-medium text-kumo-subtle">Equity</p>
                <p class="mt-1 text-2xl font-semibold tabular-nums text-kumo-default">{money.format(equity)}</p>
              </div>
              <div class="p-4 border-b border-kumo-line sm:border-b-0 sm:border-r">
                <p class="text-xs font-medium text-kumo-subtle">Cash</p>
                <p class="mt-1 text-2xl font-semibold tabular-nums text-kumo-default">{money.format(cash)}</p>
              </div>
              <div class="p-4">
                <p class="text-xs font-medium text-kumo-subtle">Unrealized P&amp;L</p>
                <p class="mt-1 text-2xl font-semibold tabular-nums {unrealized >= 0 ? 'text-kumo-success' : 'text-kumo-danger'}">
                  {money.format(unrealized)}
                </p>
              </div>
              <p class="border-t border-kumo-line px-4 py-2 text-[11px] text-kumo-subtle sm:col-span-3">
                Simulated paper account. Values are not live market prices.
              </p>
            </LayerCard>
          </div>
        </div>

        <div id="trade-markets" class="p-4 pt-0">
          <div class="grid grid-cols-1 gap-4 xl:grid-cols-[260px_minmax(0,1fr)_300px]">
            <LayerCard class="overflow-hidden">
              <div class="flex items-center justify-between border-b border-kumo-line px-3 py-2.5">
                <h2 class="text-sm font-semibold text-kumo-default">Watchlist</h2>
                <span class="text-[11px] text-kumo-subtle">{filteredInstruments.length} symbols</span>
              </div>
              <div class="max-h-[420px] overflow-y-auto">
                {#each filteredInstruments as instrument (instrument.symbol)}
                  <button
                    type="button"
                    class="flex w-full items-center justify-between gap-2 border-b border-kumo-line px-3 py-2.5 text-left last:border-b-0 hover:bg-kumo-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset {selected.symbol === instrument.symbol ? 'bg-kumo-tint' : ''}"
                    aria-pressed={selected.symbol === instrument.symbol}
                    onclick={() => selectInstrument(instrument)}
                  >
                    <span class="min-w-0">
                      <span class="block text-sm font-medium text-kumo-default">{instrument.symbol}</span>
                      <span class="block truncate text-[11px] text-kumo-subtle">{instrument.name}</span>
                    </span>
                    <span class="shrink-0 text-right">
                      <span class="block text-sm tabular-nums text-kumo-default">
                        {formatPrice(instrument.price, instrument.digits)}
                      </span>
                      <Badge variant={instrument.change >= 0 ? 'success' : 'error'}>
                        {signedPercent(instrument.change)}
                      </Badge>
                    </span>
                  </button>
                {:else}
                  <div class="px-3 py-6">
                    <p class="text-sm text-kumo-default">No symbols match “{query}”.</p>
                    <Button variant="secondary" size="xs" class="mt-2" onclick={() => (query = '')}>
                      Clear search
                    </Button>
                  </div>
                {/each}
              </div>
            </LayerCard>

            {@render priceChart(false)}

            <LayerCard class="overflow-hidden">
              <div class="flex items-center justify-between border-b border-kumo-line px-3 py-2.5">
                <h2 class="text-sm font-semibold text-kumo-default">Order book</h2>
                <span class="text-[11px] text-kumo-subtle">Spread {formatPrice(book.spread, selected.digits)}</span>
              </div>
              <div class="p-2">
                <div class="grid grid-cols-2 px-1 pb-1 text-[10px] font-medium text-kumo-subtle">
                  <span>Price</span>
                  <span class="text-right">Size</span>
                </div>
                {#each book.asks as row (row.price)}
                  <button
                    type="button"
                    class="relative grid w-full grid-cols-2 px-1 py-1 text-xs hover:bg-kumo-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset"
                    aria-label="Use ask price {formatPrice(row.price, selected.digits)}"
                    onclick={() => pickBookPrice(row.price)}
                  >
                    <span class="absolute inset-y-0 right-0 bg-kumo-danger/10" style={`width:${row.depth}%`} aria-hidden="true"></span>
                    <span class="relative text-left tabular-nums text-kumo-danger">{formatPrice(row.price, selected.digits)}</span>
                    <span class="relative text-right tabular-nums text-kumo-subtle">{row.size.toFixed(2)}</span>
                  </button>
                {/each}
                <div class="my-1 border-y border-kumo-line py-1 text-center text-[11px] text-kumo-subtle">
                  {formatPrice(selected.price, selected.digits)}
                </div>
                {#each book.bids as row (row.price)}
                  <button
                    type="button"
                    class="relative grid w-full grid-cols-2 px-1 py-1 text-xs hover:bg-kumo-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset"
                    aria-label="Use bid price {formatPrice(row.price, selected.digits)}"
                    onclick={() => pickBookPrice(row.price)}
                  >
                    <span class="absolute inset-y-0 right-0 bg-kumo-success/10" style={`width:${row.depth}%`} aria-hidden="true"></span>
                    <span class="relative text-left tabular-nums text-kumo-success">{formatPrice(row.price, selected.digits)}</span>
                    <span class="relative text-right tabular-nums text-kumo-subtle">{row.size.toFixed(2)}</span>
                  </button>
                {/each}
              </div>
            </LayerCard>
          </div>
        </div>

        <div class="p-4 pt-0 grid grid-cols-1 gap-4 xl:grid-cols-[340px_minmax(0,1fr)]">
          <div id="trade-trade">
            <LayerCard class="p-4">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h2 class="text-sm font-semibold text-kumo-default">Order ticket</h2>
                  <p class="mt-0.5 text-xs text-kumo-subtle">{selected.symbol} · {formatPrice(selected.price, selected.digits)}</p>
                </div>
                <Badge variant="outline">{orderType === 'market' ? 'Market' : 'Limit'}</Badge>
              </div>

              <div class="mt-3 grid grid-cols-2 gap-2">
                <Button
                  variant={side === 'buy' ? 'primary' : 'secondary'}
                  aria-pressed={side === 'buy'}
                  onclick={() => (side = 'buy')}
                >
                  Buy
                </Button>
                <Button
                  variant={side === 'sell' ? 'destructive' : 'secondary'}
                  aria-pressed={side === 'sell'}
                  onclick={() => (side = 'sell')}
                >
                  Sell
                </Button>
              </div>

              <div class="mt-2 flex gap-1" role="group" aria-label="Order type">
                <Button
                  variant={orderType === 'market' ? 'outline' : 'ghost'}
                  size="xs"
                  aria-pressed={orderType === 'market'}
                  onclick={() => (orderType = 'market')}
                >
                  Market
                </Button>
                <Button
                  variant={orderType === 'limit' ? 'outline' : 'ghost'}
                  size="xs"
                  aria-pressed={orderType === 'limit'}
                  onclick={() => (orderType = 'limit')}
                >
                  Limit
                </Button>
              </div>

              <div class="mt-3 space-y-2">
                <Input label="Quantity" type="number" min="0" step="0.01" bind:value={quantity} />
                {#if orderType === 'limit'}
                  <Input label="Limit price" type="number" min="0" step="0.01" bind:value={limitPrice} />
                {/if}
              </div>

              <div class="mt-3 space-y-1 text-xs">
                <div class="flex justify-between gap-2">
                  <span class="text-kumo-subtle">Estimated total</span>
                  <span class="tabular-nums text-kumo-default">{money.format(estimatedTotal)}</span>
                </div>
                <div class="flex justify-between gap-2">
                  <span class="text-kumo-subtle">Available cash</span>
                  <span class="tabular-nums text-kumo-default">{money.format(cash)}</span>
                </div>
                <div class="flex justify-between gap-2">
                  <span class="text-kumo-subtle">Position</span>
                  <span class="tabular-nums text-kumo-default">{formatQty(selectedPosition?.qty ?? 0)} {selected.symbol}</span>
                </div>
              </div>

              <Button
                class="mt-3 w-full justify-center"
                variant={side === 'buy' ? 'primary' : 'destructive'}
                onclick={submitOrder}
              >
                {side === 'buy' ? 'Buy' : 'Sell'} {selected.symbol}
              </Button>

              {#if ticketMessage}
                <p class="mt-2 text-xs {ticketError ? 'text-kumo-danger' : 'text-kumo-success'}" aria-live="polite">
                  {ticketMessage}
                </p>
              {/if}
            </LayerCard>
          </div>

          <div id="trade-portfolio">
            <LayerCard class="overflow-hidden">
              <div class="flex flex-wrap items-start justify-between gap-2 border-b border-kumo-line px-4 py-3">
                <div>
                  <h2 class="text-sm font-semibold text-kumo-default">Positions</h2>
                  <p class="mt-0.5 text-xs text-kumo-subtle">{positions.length} open positions. Simulated.</p>
                </div>
                {#if positionMessage}
                  <p class="text-xs text-kumo-success" aria-live="polite">{positionMessage}</p>
                {/if}
              </div>
              <div class="overflow-x-auto">
                <Table class="min-w-[520px]">
                  <Table.Header>
                    <Table.Row>
                      <Table.Head>Symbol</Table.Head>
                      <Table.Head>P&amp;L</Table.Head>
                      <Table.Head>Qty</Table.Head>
                      <Table.Head>Mark</Table.Head>
                      <Table.Head>Action</Table.Head>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {#each positions as position (position.symbol)}
                      <Table.Row>
                        <Table.Cell>
                          <span class="block font-medium text-kumo-default">{position.symbol}</span>
                          <span class="block text-[11px] text-kumo-subtle">
                            Entry {formatPrice(position.entry, digitsOf(position.symbol))}
                          </span>
                        </Table.Cell>
                        <Table.Cell>
                          <span class="tabular-nums {priceOf(position.symbol) >= position.entry ? 'text-kumo-success' : 'text-kumo-danger'}">
                            {money.format((priceOf(position.symbol) - position.entry) * position.qty)}
                          </span>
                        </Table.Cell>
                        <Table.Cell>{formatQty(position.qty)}</Table.Cell>
                        <Table.Cell><span class="tabular-nums text-kumo-default">{formatPrice(priceOf(position.symbol), digitsOf(position.symbol))}</span></Table.Cell>
                        <Table.Cell>
                          <Button variant="ghost" size="xs" onclick={() => closePosition(position)}>
                            Close
                          </Button>
                        </Table.Cell>
                      </Table.Row>
                    {:else}
                      <Table.Row>
                        <Table.Cell colspan={5} class="py-8 text-center">
                          <p class="text-sm text-kumo-default">No open positions.</p>
                          <Button variant="secondary" size="sm" class="mx-auto mt-3" onclick={() => goTo('markets')}>
                            Browse markets
                          </Button>
                        </Table.Cell>
                      </Table.Row>
                    {/each}
                  </Table.Body>
                </Table>
              </div>
            </LayerCard>
          </div>
        </div>

        <div id="trade-orders" class="p-4 pt-0">
          <LayerCard class="overflow-hidden">
            <div class="flex flex-wrap items-start justify-between gap-2 border-b border-kumo-line px-4 py-3">
              <div>
                <h2 class="text-sm font-semibold text-kumo-default">Open orders</h2>
                <p class="mt-0.5 text-xs text-kumo-subtle">{orders.length} working orders. Simulated.</p>
              </div>
              {#if orderMessage}
                <p class="text-xs text-kumo-success" aria-live="polite">{orderMessage}</p>
              {/if}
            </div>
            <div class="overflow-x-auto">
              <Table class="min-w-[680px]">
                <Table.Header>
                  <Table.Row>
                    <Table.Head>Symbol</Table.Head>
                    <Table.Head>Side</Table.Head>
                    <Table.Head>Type</Table.Head>
                    <Table.Head>Qty</Table.Head>
                    <Table.Head>Limit</Table.Head>
                    <Table.Head>Status</Table.Head>
                    <Table.Head>Action</Table.Head>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {#each orders as order (order.id)}
                    <Table.Row>
                      <Table.Cell><span class="font-medium text-kumo-default">{order.symbol}</span></Table.Cell>
                      <Table.Cell>{order.side}</Table.Cell>
                      <Table.Cell>{order.type}</Table.Cell>
                      <Table.Cell>{formatQty(order.qty)}</Table.Cell>
                      <Table.Cell><span class="tabular-nums text-kumo-subtle">{formatPrice(order.price, digitsOf(order.symbol))}</span></Table.Cell>
                      <Table.Cell><Badge variant="warning" appearance="dot">Working</Badge></Table.Cell>
                      <Table.Cell>
                        <Button variant="ghost" size="xs" onclick={() => cancelOrder(order)}>Cancel</Button>
                      </Table.Cell>
                    </Table.Row>
                  {:else}
                    <Table.Row>
                      <Table.Cell colspan={7} class="py-8 text-center">
                        <p class="text-sm text-kumo-default">No working orders.</p>
                        <p class="mt-1 text-xs text-kumo-subtle">Place a limit order to see it here.</p>
                      </Table.Cell>
                    </Table.Row>
                  {/each}
                </Table.Body>
              </Table>
            </div>
          </LayerCard>
        </div>

        <p class="px-4 pb-6 text-[11px] text-kumo-subtle">
          Simulated market data for a layout example. Orders, cash, and positions are local only. Not investment advice.
        </p>
      </div>
    </main>
  </Sidebar.Provider>
</div>

{#if chartExpanded}
  <div
    class="fixed inset-0 z-50 overflow-auto overscroll-contain bg-kumo-canvas p-3 md:p-6"
    role="dialog"
    aria-modal="true"
    aria-label="Full-screen price chart"
  >
    <div class="mx-auto h-full max-w-[1400px]">
      {@render priceChart(true)}
    </div>
  </div>
{/if}

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape' && chartExpanded) closeChart();
  }}
/>