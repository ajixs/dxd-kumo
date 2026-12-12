<script>
  import LinkButton from '../custom/LinkButton.svelte';
</script>

<h1>Trading dashboard</h1>

<p>
  A paper-trading desk assembled from Kumo components. It is a separate page so
  it can be judged as an application screen, not as a component demo. The page
  uses simulated market data only; orders, cash, and positions stay in the
  browser.
</p>

<p>
  <LinkButton href="/trading.html" variant="secondary" size="sm">
    Open trading dashboard
  </LinkButton>
</p>

<h2>What is included</h2>

<ul>
  <li>Dark-first desk with a working theme toggle.</li>
  <li>Portfolio strip for equity, cash, and unrealized P&amp;L.</li>
  <li>Watchlist with symbol search, selection, and price change badges.</li>
  <li>Price chart with working 1H, 1D, 1W, 1M, and 1Y timeframes.</li>
  <li>Order book with clickable bid and ask levels.</li>
  <li>Order ticket for market and limit orders, buy and sell, with validation.</li>
  <li>Positions and open orders with close and cancel actions.</li>
  <li>Reset demo action that restores the starting cash, positions, and orders.</li>
</ul>

<h2>Simulation boundary</h2>

<p>
  Every quote is a fixed sample value. Market orders update the local cash and
  positions, limit orders appear in Open orders, and closing a position returns
  its market value to cash. Nothing is sent to a server and no value is live.
</p>
