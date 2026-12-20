# Switchboard · Energy-Aware Software-Defined Networking

A JavaScript control-plane simulator for comparing power-aware and latency-aware forwarding. Open **index.html** in a browser. The entire example runs locally. No controller installation, switch access or external dependencies are needed.

## Experiment

The six-switch, ten-link graph has three unsplittable demands. Set the offered load in Mbps for each demand, choose a per-path delay limit and click **Optimize**. Switch between policies to see link utilization and forwarding paths. A zero rate disables a flow. Try setting A → F to 120 Mbps to observe infeasibility.

1. Enumerate every simple path meeting the per-path delay and capacity limits.
2. Combine paths recursively, rejecting any assignment that exceeds shared capacity in either direction combined.
3. For each feasible assignment, sum the wattage of its active links once and calculate the sum of rate times latency.
4. Select minimum active power with weighted delay as a tie-breaker. Also calculate minimum weighted delay with power as a tie-breaker. Every admitted plan serves all demands.

For the built-in 45, 20 and 30 Mbps example with a 12 ms limit, the solver finds 1,586 feasible combinations. Minimum power uses 18 W at 7.84 ms average delay. Minimum delay uses 30 W at 5.58 ms. All ten links together draw 56 W in this model.

These are simulated link power values. Over one hour at steady load, 18 W corresponds to 18 Wh. The model omits switch base power, transitions, queuing delays, packet loss and resilience requirements. Exhaustive enumeration is suitable only for small networks. No packets or flow-table updates are sent.

## Development

The graph, path search and optimizer are in topology.js. The interface uses plain SVG and DOM APIs in app.js. Run `node --test` with Node 22+ to check path optimality, capacity, infeasibility, empty traffic, cycle avoidance and invalid input.

## Community and license

[How to contribute](CONTRIBUTING.md) · [Report a security concern](SECURITY.md) · [MIT license](LICENSE)
