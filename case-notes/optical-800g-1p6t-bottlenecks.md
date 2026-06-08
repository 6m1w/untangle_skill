# 800G/1.6T Optical Module Bottlenecks

Source case: local stack data plus public research sources.

Diagram: `examples/real-cases/optical-800g-1p6t-bottlenecks.mmd`

## Why This Case Works

This is a real research-question case. The diagram is not a company pitch; it maps the demand sink, module formats, optical/electrical chips, materials, switching fabric, and bottleneck risks.

## Sources

- `[S0]` Local layer spine: sibling local repo `optics/src/data/opticalStack.ts` (not included in this repository).
- `[S1]` IEEE 802.3df and P802.3dj public pages: https://www.ieee802.org/3/df/ and https://www.ieee802.org/3/email_dialog/msg01813.html
- `[S2]` McKinsey networking optics report PDF: https://www.mckinsey.com/~/media/mckinsey/industries/technology%20media%20and%20telecommunications/high%20tech/our%20insights/opportunities%20in%20networking%20optics%20boosting%20supply%20for%20data%20centers/opportunities-in-networking-optics-boosting-supply-for-data-centers.pdf?shouldindex=false
- `[S3]` TrendForce 800G+ transceiver forecast: https://www.trendforce.com/presscenter/news/20251208-12823.html
- `[S4]` NVIDIA Spectrum-X800 and SN5600 materials: https://4719eaee91034be722d8-c86a406a93c55de2464febd03debd4f0.ssl.cf1.rackcdn.com/sb_ethernet-spectrum-x800.pdf and https://www.delltechnologies.com/asset/en-us/products/networking/technical-support/nvidia-spectrum-sn5600-datasheet.pdf
- `[S5]` Marvell Ara / LPO light engine materials: https://www.marvell.com/content/dam/marvell/en/public-collateral/dsp/marvell-ara-pam4-dsp-product-brief.pdf and https://www.marvell.com/company/newsroom/marvell-demonstrates-silicon-photonics-light-engine-for-low-power-rack-scale-interconnect-in-ai-networks.html
- `[S6]` Broadcom Tomahawk 6 / TH6-Davisson materials: https://investors.broadcom.com/news-releases/news-release-details/broadcom-ships-tomahawk-6-worlds-first-1024-tbps-switch and https://investors.broadcom.com/node/63626/pdf
- `[S7]` Ethernet Alliance ECOC 2025 interoperability note: https://ethernetalliance.org/blog/2025/10/27/ecoc-2025-interoperability-at-800g-is-given-advancing-toward-1-6t/
- `[S8]` Lumentum/Coherent 200G optical component materials: https://www.lumentum.com/en/products/eml-200g-pam4-cwdm-laser and https://www.coherent.com/news/press-releases/optical-transceivers-based-on-200g-vcsels
- `[S9]` Corning/Meta fiber and connectivity agreement: https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2026/01/corning-and-meta-announce-multiyear-up-to-6-billion-agreement-to-accelerate-us-data-center-buildout.html

## Cautions

- This is not investment advice.
- Public sources have different publication dates and company incentives.
- Customer allocation, module margin, exact fiber shortage, and some LiNbO3 mass-production constraints are marked `unknown` when not publicly quantified.
