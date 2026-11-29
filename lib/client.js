window.__ModuleLoader__.load({
	id: "@local/dsh-client-ui-skin-whale-orbit",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		const STORAGE_KEY = "dsh_whale_orbit_enabled";
		const STYLE_ID = "whale-orbit-skin-css";
		const STAGE_ID = "whale-orbit-stage";
		const TOGGLE_ID = "whale-orbit-toggle";
		const ON_CLASS = "whale-orbit-on";

		function assetUrl(file) {
			return new URL(`skin-assets/whale-orbit/${file}`, document.baseURI).href;
		}

		function starPoints(cx, cy, nTips, rOut, rIn, rotDeg = 0) {
			const pts = [];
			const step = 180 / nTips;
			for (let i = 0; i < nTips * 2; i++) {
				const ang = ((rotDeg + i * step - 90) * Math.PI) / 180;
				const r = i % 2 === 0 ? rOut : rIn;
				pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
			}
			return pts.join(" ");
		}

		function buildCelestialChartSvg() {
			const r = 290;
			const r2 = r * 0.84;
			const r3 = r * 0.72;
			const r4 = r * 0.46;

			const outer = [
				`<circle cx="0" cy="0" r="${r}" fill="none" stroke="#76b8ff" stroke-opacity="0.42" stroke-width="1"/>`,
				`<circle cx="0" cy="0" r="${r - 6}" fill="none" stroke="#76b8ff" stroke-opacity="0.16" stroke-width="0.75"/>`,
				`<circle cx="0" cy="0" r="${r2.toFixed(1)}" fill="none" stroke="#8f8be8" stroke-opacity="0.42" stroke-width="0.9"/>`,
				`<circle cx="0" cy="0" r="${r3.toFixed(1)}" fill="none" stroke="#76b8ff" stroke-opacity="0.22" stroke-width="0.8"/>`
			];

			for (let k = 0; k < 72; k++) {
				const a = (2 * Math.PI * k) / 72;
				const ln = k % 6 === 0 ? 14 : 6;
				outer.push(
					`<line x1="${(r * Math.cos(a)).toFixed(1)}" y1="${(r * Math.sin(a)).toFixed(1)}" ` +
					`x2="${((r + ln) * Math.cos(a)).toFixed(1)}" y2="${((r + ln) * Math.sin(a)).toFixed(1)}" ` +
					`stroke="#edd5a2" stroke-opacity="0.48" stroke-width="0.9"/>`
				);
			}

			for (let k = 0; k < 4; k++) {
				const a = (k * Math.PI) / 2;
				const sx = (r + 22) * Math.cos(a);
				const sy = (r + 22) * Math.sin(a);
				outer.push(
					`<polygon class="wo-twinkle" style="--dur:${(4.4 + k * 0.7).toFixed(1)}s;--delay:${(k * 0.6).toFixed(1)}s" ` +
					`points="${starPoints(sx, sy, 4, 7.2, 2.0)}" fill="#edd5a2" fill-opacity="0.85"/>`
				);
			}

			const zodiac = [];
			for (let k = 0; k < 12; k++) {
				const a = (2 * Math.PI * k) / 12;
				zodiac.push(
					`<line x1="${(r3 * Math.cos(a)).toFixed(1)}" y1="${(r3 * Math.sin(a)).toFixed(1)}" ` +
					`x2="${(r2 * Math.cos(a)).toFixed(1)}" y2="${(r2 * Math.sin(a)).toFixed(1)}" ` +
					`stroke="#76b8ff" stroke-opacity="0.38" stroke-width="0.85"/>`
				);
				const am = a + Math.PI / 12;
				const rm = (r2 + r3) / 2;
				const sx = rm * Math.cos(am);
				const sy = rm * Math.sin(am);
				const g = k % 3;
				if (g === 0) {
					zodiac.push(`<polygon points="${starPoints(sx, sy, 4, 6.8, 2.0)}" fill="#edd5a2" fill-opacity="0.48"/>`);
				} else if (g === 1) {
					zodiac.push(
						`<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4.2" fill="none" stroke="#63d8ff" stroke-opacity="0.48" stroke-width="1.1"/>` +
						`<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="1.4" fill="#63d8ff" fill-opacity="0.6"/>`
					);
				} else {
					zodiac.push(
						`<path d="M ${(sx + 1.5).toFixed(1)},${(sy - 5.5).toFixed(1)} A 5.6,5.6 0 1,0 ${(sx + 1.5).toFixed(1)},${(sy + 5.5).toFixed(1)} ` +
						`A 4.2,4.2 0 1,1 ${(sx + 1.5).toFixed(1)},${(sy - 5.5).toFixed(1)} Z" fill="#edd5a2" fill-opacity="0.46"/>`
					);
				}
			}

			const innerDash =
				`<g class="wo-spin-ccw-slow">` +
				`<circle cx="0" cy="0" r="${r4.toFixed(1)}" fill="none" stroke="#63d8ff" stroke-opacity="0.42" stroke-width="0.95" stroke-dasharray="3.2 6.8"/>` +
				`</g>`;

			const orbits = [
				[r * 0.95, r * 0.36, -18, 44, "#edd5a2"],
				[r * 0.80, r * 0.30, 24, 62, "#63d8ff"]
			].map(([rx, ry, rot, dur, col], idx) => {
				const d = `M ${-rx.toFixed(1)},0 A ${rx.toFixed(1)},${ry.toFixed(1)} 0 1,0 ${rx.toFixed(1)},0 A ${rx.toFixed(1)},${ry.toFixed(1)} 0 1,0 ${-rx.toFixed(1)},0`;
				return (
					`<g transform="rotate(${rot})">` +
					`<path d="${d}" fill="none" stroke="#76b8ff" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="4.5 4.5"/>` +
					`<circle r="4.0" fill="${col}" fill-opacity="0.82">` +
					`<animateMotion dur="${dur}s" begin="${-idx * 17}s" repeatCount="indefinite" path="${d}"/>` +
					`</circle></g>`
				);
			}).join("");

			const rp = r * 0.60;
			const moonPhases = [];
			for (let i = 0; i < 7; i++) {
				const a = ((40 + i * 16.7) * Math.PI) / 180;
				const mx = rp * Math.cos(a);
				const my = rp * Math.sin(a);
				const rr = 8.0;
				const f = i / 6;
				const sh = (f * 2 - 1) * rr * 1.95;
				const clipId = `wo-mp-${i}`;
				moonPhases.push(
					`<defs><clipPath id="${clipId}"><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${rr.toFixed(1)}"/></clipPath></defs>` +
					`<g opacity="0.86">` +
					`<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${rr.toFixed(1)}" fill="#f3e6c8" fill-opacity="0.56"/>` +
					`<circle cx="${(mx + sh).toFixed(1)}" cy="${my.toFixed(1)}" r="${rr.toFixed(1)}" fill="#121942" clip-path="url(#${clipId})"/>` +
					`<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${rr.toFixed(1)}" fill="none" stroke="#f3e6c8" stroke-opacity="0.48" stroke-width="0.85"/>` +
					`</g>`
				);
			}

			const px = r * 0.62;
			const py = -r * 0.42;
			const ringedPlanet =
				`<g class="wo-planet-bob" transform="translate(${px.toFixed(1)}, ${py.toFixed(1)})">` +
				`<path d="M -25,0 A 25,6.8 0 0,1 25,0" transform="rotate(-14)" fill="none" stroke="#edd5a2" stroke-opacity="0.48" stroke-width="1.2"/>` +
				`<circle cx="0" cy="0" r="11.5" fill="#63c8ff" fill-opacity="0.62"/>` +
				`<circle cx="-3.5" cy="-3.5" r="4.8" fill="#e6f9ff" fill-opacity="0.42"/>` +
				`<path d="M 25,0 A 25,6.8 0 0,1 -25,0" transform="rotate(-14)" fill="none" stroke="#edd5a2" stroke-opacity="0.82" stroke-width="1.45"/>` +
				`</g>`;

			return (
				`<svg class="wo-chart-svg" viewBox="-340 -340 680 680" aria-hidden="true">` +
				`<g class="wo-spin-cw-slow">${outer.join("")}${zodiac.join("")}</g>` +
				innerDash + orbits + moonPhases.join("") + ringedPlanet +
				`</svg>`
			);
		}

		function buildAstrolabeSvg(isFront) {
			if (!isFront) {
				const parts = [
					`<circle cx="0" cy="0" r="190" fill="#58b9ff" fill-opacity="0.10"/>`,
					`<circle cx="0" cy="0" r="218" fill="none" stroke="#edd5a2" stroke-opacity="0.60" stroke-width="1.5"/>`,
					`<circle cx="0" cy="0" r="236" fill="none" stroke="#76d7ff" stroke-opacity="0.48" stroke-width="1.8" stroke-dasharray="220 52 180 64"/>`,
					`<circle cx="0" cy="0" r="254" fill="none" stroke="#8f8be8" stroke-opacity="0.44" stroke-width="1.3" stroke-dasharray="280 64 140 50"/>`,
					`<circle cx="0" cy="0" r="196" fill="none" stroke="#76d7ff" stroke-opacity="0.38" stroke-width="1.1" stroke-dasharray="190 70"/>`
				];
				for (let k = 0; k < 72; k++) {
					const a = (2 * Math.PI * k) / 72;
					const bx = 227 * Math.cos(a);
					const by = 227 * Math.sin(a);
					const br = k % 3 === 0 ? 2.1 : 1.1;
					const bCol = k % 2 === 0 ? "#edd5a2" : "#76d7ff";
					parts.push(`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${br}" fill="${bCol}" fill-opacity="0.78"/>`);

					const major = k % 6 === 0;
					const mid = k % 3 === 0 && !major;
					const r0 = 259;
					const r1 = major ? 306 : mid ? 286 : 272;
					const rCol = major || mid ? "#edd5a2" : "#76d7ff";
					const rOp = major ? 0.72 : mid ? 0.48 : 0.28;
					const rSw = major ? 1.5 : mid ? 1.1 : 0.85;
					parts.push(
						`<line x1="${(r0 * Math.cos(a)).toFixed(1)}" y1="${(r0 * Math.sin(a)).toFixed(1)}" ` +
						`x2="${(r1 * Math.cos(a)).toFixed(1)}" y2="${(r1 * Math.sin(a)).toFixed(1)}" ` +
						`stroke="${rCol}" stroke-opacity="${rOp}" stroke-width="${rSw}"/>`
					);
					if (major) {
						const sx = (r1 + 9) * Math.cos(a);
						const sy = (r1 + 9) * Math.sin(a);
						parts.push(`<polygon points="${starPoints(sx, sy, 4, 6.8, 1.9)}" fill="#edd5a2" fill-opacity="0.86"/>`);
					}
				}
				return (
					`<svg viewBox="-330 -330 660 660" aria-hidden="true">` +
					`<defs><radialGradient id="wo-halo-glow" cx="50%" cy="50%" r="50%">` +
					`<stop offset="0%" stop-color="#58b9ff" stop-opacity="0.28"/>` +
					`<stop offset="55%" stop-color="#6c63ff" stop-opacity="0.14"/>` +
					`<stop offset="100%" stop-color="#0d1532" stop-opacity="0"/>` +
					`</radialGradient></defs>` +
					`<circle cx="0" cy="0" r="285" fill="url(#wo-halo-glow)"/>` +
					`<g class="wo-spin-cw-med">${parts.join("")}</g>` +
					`</svg>`
				);
			}
			const orbitPath = "M -242,0 A 242,76 0 1,0 242,0 A 242,76 0 1,0 -242,0";
			return (
				`<svg viewBox="-280 -280 560 560" aria-hidden="true">` +
				`<g transform="rotate(-17)">` +
				`<path d="${orbitPath}" fill="none" stroke="#76d7ff" stroke-opacity="0.52" stroke-width="1.35"/>` +
				`<path d="M -226,0 A 226,64 0 1,0 226,0 A 226,64 0 1,0 -226,0" fill="none" stroke="#edd5a2" stroke-opacity="0.36" stroke-width="0.9" stroke-dasharray="4 6"/>` +
				`<circle r="4.5" fill="#edd5a2" fill-opacity="0.95">` +
				`<animateMotion dur="19s" repeatCount="indefinite" path="${orbitPath}"/>` +
				`</circle>` +
				`<circle r="3.4" fill="#63d8ff" fill-opacity="0.9">` +
				`<animateMotion dur="19s" begin="-9.5s" repeatCount="indefinite" path="${orbitPath}"/>` +
				`</circle></g></svg>`
			);
		}

		function buildHourglassRingSvg() {
			const stars = [0, 90, 180, 270].map((deg) => {
				const a = (deg * Math.PI) / 180;
				return `<polygon points="${starPoints(100 + 82 * Math.cos(a), 100 + 82 * Math.sin(a), 4, 7.2, 2.0)}" fill="#edd5a2" fill-opacity="0.86"/>`;
			}).join("");
			return (
				`<svg class="wo-hg-ring" viewBox="0 0 200 200" aria-hidden="true">` +
				`<g class="wo-spin-ccw-slow">` +
				`<circle cx="100" cy="100" r="82" fill="none" stroke="#76b8ff" stroke-opacity="0.36" stroke-width="1.1" stroke-dasharray="5 5"/>` +
				`<circle cx="100" cy="100" r="70" fill="none" stroke="#edd5a2" stroke-opacity="0.28" stroke-width="0.8" stroke-dasharray="2 7"/>` +
				`${stars}</g></svg>`
			);
		}

		function buildHourglassSvg() {
			return (
				`<svg class="wo-hourglass-svg" viewBox="0 0 120 170" aria-hidden="true">` +
				`<defs><linearGradient id="wo-sand" x1="0" y1="0" x2="0" y2="1">` +
				`<stop offset="0%" stop-color="#7fe2ff"/><stop offset="100%" stop-color="#7c7cf6"/>` +
				`</linearGradient></defs>` +
				`<rect x="26" y="18" width="68" height="7" rx="3.5" fill="#edd5a2" fill-opacity="0.92"/>` +
				`<rect x="26" y="145" width="68" height="7" rx="3.5" fill="#edd5a2" fill-opacity="0.92"/>` +
				`<line x1="34" y1="25" x2="34" y2="145" stroke="#edd5a2" stroke-opacity="0.58" stroke-width="2"/>` +
				`<line x1="86" y1="25" x2="86" y2="145" stroke="#edd5a2" stroke-opacity="0.58" stroke-width="2"/>` +
				`<path d="M 38,26 C 38,56 55,74 58,85 C 55,96 38,114 38,144 L 82,144 C 82,114 65,96 62,85 C 65,74 82,56 82,26 Z" ` +
				`fill="#151d47" fill-opacity="0.72" stroke="#edd5a2" stroke-opacity="0.80" stroke-width="1.8"/>` +
				`<path d="M 44,32 C 44,48 51,62 56,72" fill="none" stroke="#dff8ff" stroke-opacity="0.34" stroke-width="1.6" stroke-linecap="round"/>` +
				`<path d="M 43,44 Q 60,50 77,44 C 73,62 63,74 60,82 C 57,74 47,62 43,44 Z" fill="url(#wo-sand)" fill-opacity="0.78"/>` +
				`<path d="M 42,142 C 44,126 53,119 60,115 C 67,119 76,126 78,142 Z" fill="url(#wo-sand)" fill-opacity="0.90"/>` +
				`<line x1="60" y1="84" x2="60" y2="117" stroke="#9beeff" stroke-width="1.6" stroke-dasharray="2 3"/>` +
				`<circle cx="60" cy="96" r="1.4" fill="#fff6dc" fill-opacity="0.85"/>` +
				`<circle cx="60" cy="107" r="1.2" fill="#9beeff" fill-opacity="0.85"/>` +
				`<polygon points="${starPoints(60, 10, 4, 6, 1.8)}" fill="#edd5a2"/>` +
				`</svg>`
			);
		}

		function buildTopLeftRibbonSvg() {
			return (
				`<svg class="wo-ribbon-svg" viewBox="0 0 210 210" aria-hidden="true">` +
				`<defs>` +
				`<linearGradient id="wo-rib-navy" x1="0" y1="0" x2="1" y2="1">` +
				`<stop offset="0%" stop-color="#1d2b68"/><stop offset="100%" stop-color="#0f173c"/>` +
				`</linearGradient>` +
				`<linearGradient id="wo-rib-sapphire" x1="0" y1="0" x2="1" y2="1">` +
				`<stop offset="0%" stop-color="#7bb0ff"/><stop offset="60%" stop-color="#4e78e3"/><stop offset="100%" stop-color="#3654b8"/>` +
				`</linearGradient>` +
				`<linearGradient id="wo-rib-aqua" x1="0" y1="0" x2="1" y2="1">` +
				`<stop offset="0%" stop-color="#a5f0ff"/><stop offset="100%" stop-color="#5ec4ff"/>` +
				`</linearGradient>` +
				`</defs>` +
				// Flowing dark navy tail
				`<path d="M 10,4 C 66,8 128,46 184,128 C 154,118 122,94 94,76 C 58,52 24,30 4,14 Z" fill="url(#wo-rib-navy)" fill-opacity="0.88" stroke="#7094ff" stroke-opacity="0.32" stroke-width="1"/>` +
				// Graceful sapphire wave arc
				`<path d="M 4,24 C 54,32 104,76 146,162 L 122,148 L 106,172 C 74,106 34,58 4,38 Z" fill="url(#wo-rib-sapphire)" fill-opacity="0.90" stroke="#bde6ff" stroke-opacity="0.45" stroke-width="0.9"/>` +
				// Delicate ice-aqua inner silk tail
				`<path d="M 8,54 C 44,68 74,106 94,174 L 78,160 L 62,178 C 50,124 30,88 6,66 Z" fill="url(#wo-rib-aqua)" fill-opacity="0.86" stroke="#e4fbff" stroke-opacity="0.42" stroke-width="0.8"/>` +
				// Sparkle star accents along the curve
				`<polygon class="wo-twinkle" style="--dur:4.2s;--delay:0.2s" points="${starPoints(134, 88, 4, 8.2, 2.3)}" fill="#edd5a2" fill-opacity="0.90"/>` +
				`<polygon class="wo-twinkle" style="--dur:5.4s;--delay:1.1s" points="${starPoints(168, 128, 4, 5.5, 1.6)}" fill="#8fe8ff" fill-opacity="0.88"/>` +
				`<polygon class="wo-twinkle" style="--dur:4.8s;--delay:0.7s" points="${starPoints(84, 122, 4, 6.2, 1.8)}" fill="#edd5a2" fill-opacity="0.84"/>` +
				`<circle cx="52" cy="70" r="2.2" fill="#fff5d6" fill-opacity="0.86"/>` +
				`<circle cx="114" cy="112" r="1.8" fill="#a2f0ff" fill-opacity="0.84"/>` +
				`</svg>`
			);
		}

		function buildStageFrameSvg() {
			const c = (x, y) =>
				`<polygon points="${starPoints(x, y, 4, 6.5, 1.8)}" fill="#edd5a2" fill-opacity="0.62"/>`;
			return (
				`<svg class="wo-stage-frame" viewBox="0 0 1000 680" preserveAspectRatio="none" aria-hidden="true">` +
				`<rect x="10" y="10" width="980" height="660" rx="6" fill="none" stroke="#edd5a2" stroke-opacity="0.20" stroke-width="1" vector-effect="non-scaling-stroke"/>` +
				`${c(10, 10)}${c(990, 10)}${c(10, 670)}${c(990, 670)}` +
				`</svg>`
			);
		}

		function buildBokehHtml() {
			const orbs = [
				{ l: "18%", t: "24%", s: 38, bg: "rgba(118, 215, 255, 0.08)", d: "14s", dl: "-2s" },
				{ l: "74%", t: "20%", s: 46, bg: "rgba(237, 213, 162, 0.07)", d: "16s", dl: "-6s" },
				{ l: "42%", t: "74%", s: 32, bg: "rgba(143, 139, 232, 0.09)", d: "13s", dl: "-4s" },
				{ l: "84%", t: "58%", s: 42, bg: "rgba(118, 215, 255, 0.07)", d: "15s", dl: "-9s" },
				{ l: "27%", t: "62%", s: 28, bg: "rgba(237, 213, 162, 0.08)", d: "12s", dl: "-1s" }
			];
			return (
				`<div class="wo-bokeh-layer">` +
				orbs.map((o) =>
					`<span class="wo-bokeh" style="left:${o.l};top:${o.t};width:${o.s}px;height:${o.s}px;background:${o.bg};--dur:${o.d};--delay:${o.dl}"></span>`
				).join("") +
				`</div>`
			);
		}

		function buildLanternSvg() {
			return (
				`<svg class="wo-lantern-svg" viewBox="0 0 110 170" aria-hidden="true">` +
				`<defs><radialGradient id="wo-lantern-glow" cx="50%" cy="56%" r="50%">` +
				`<stop offset="0%" stop-color="#ffe7a8" stop-opacity="0.92"/>` +
				`<stop offset="48%" stop-color="#ffd074" stop-opacity="0.34"/>` +
				`<stop offset="100%" stop-color="#ffd074" stop-opacity="0"/>` +
				`</radialGradient></defs>` +
				`<circle cx="55" cy="96" r="52" fill="url(#wo-lantern-glow)"/>` +
				`<path d="M 40,42 C 40,24 70,24 70,42" fill="none" stroke="#edd5a2" stroke-width="2.4"/>` +
				`<polygon points="32,46 78,46 68,36 42,36" fill="#232c5f" stroke="#edd5a2" stroke-width="1.6"/>` +
				`<rect x="33" y="46" width="44" height="68" rx="10" fill="#17204d" fill-opacity="0.72" stroke="#edd5a2" stroke-width="2"/>` +
				`<polygon points="${starPoints(55, 80, 4, 15, 5.2)}" fill="#ffe9ad"/>` +
				`<polygon points="28,114 82,114 74,126 36,126" fill="#232c5f" stroke="#edd5a2" stroke-width="1.6"/>` +
				`<circle cx="55" cy="133" r="4" fill="#edd5a2"/>` +
				`</svg>`
			);
		}

		function buildPendantSvg() {
			const diamondChain = (cx, y0, count = 3, step = 22) => {
				const out = [];
				for (let i = 0; i < count; i++) {
					const y = y0 + i * step;
					out.push(
						`<polygon points="${cx},${y} ${cx + 8},${y + 9} ${cx},${y + 18} ${cx - 8},${y + 9}" ` +
						`fill="none" stroke="url(#wo-gold-grad)" stroke-width="2.2" stroke-linejoin="round"/>`
					);
				}
				return out.join("");
			};
			return (
				`<svg class="wo-pendant-svg" viewBox="0 0 220 270" aria-hidden="true">` +
				`<defs>` +
				`<linearGradient id="wo-gold-grad" x1="0" y1="0" x2="1" y2="1">` +
				`<stop offset="0%" stop-color="#fff0c6"/><stop offset="50%" stop-color="#edd5a2"/><stop offset="100%" stop-color="#cfa352"/>` +
				`</linearGradient>` +
				`<linearGradient id="wo-bow-navy" x1="0" y1="0" x2="1" y2="1">` +
				`<stop offset="0%" stop-color="#22306e"/><stop offset="100%" stop-color="#11193f"/>` +
				`</linearGradient>` +
				`<linearGradient id="wo-bow-sapphire" x1="0" y1="0" x2="0" y2="1">` +
				`<stop offset="0%" stop-color="#7caeff"/><stop offset="55%" stop-color="#567ee6"/><stop offset="100%" stop-color="#3f5ec9"/>` +
				`</linearGradient>` +
				`<linearGradient id="wo-bow-aqua" x1="0" y1="0" x2="1" y2="1">` +
				`<stop offset="0%" stop-color="#a2f0ff"/><stop offset="100%" stop-color="#5ec4ff"/>` +
				`</linearGradient>` +
				`</defs>` +
				// Top hanging gold ring & clasp bead
				`<path d="M 110,4 C 102,4 100,19 110,30 C 120,19 118,4 110,4 Z" fill="none" stroke="url(#wo-gold-grad)" stroke-width="3.6" stroke-linejoin="round"/>` +
				`<circle cx="110" cy="36" r="6.5" fill="url(#wo-gold-grad)"/>` +
				// Accent ice-aqua side swallowtail wings peeking out beneath loops
				`<path d="M 96,86 L 20,114 L 36,125 L 26,138 L 96,104 Z" fill="url(#wo-bow-aqua)" fill-opacity="0.92" stroke="#dff9ff" stroke-opacity="0.45" stroke-width="0.9"/>` +
				`<path d="M 124,86 L 200,114 L 184,125 L 194,138 L 124,104 Z" fill="url(#wo-bow-aqua)" fill-opacity="0.92" stroke="#dff9ff" stroke-opacity="0.45" stroke-width="0.9"/>` +
				// Outer long swallowtail tails (midnight navy)
				`<path d="M 98,92 C 74,118 42,162 20,206 L 44,195 L 54,218 C 72,176 92,134 105,104 Z" fill="url(#wo-bow-navy)" stroke="#7094ff" stroke-opacity="0.35" stroke-width="1"/>` +
				`<path d="M 122,92 C 146,118 178,162 200,206 L 176,195 L 166,218 C 148,176 128,134 115,104 Z" fill="url(#wo-bow-navy)" stroke="#7094ff" stroke-opacity="0.35" stroke-width="1"/>` +
				// Inner flowing swallowtail tails (sapphire-periwinkle)
				`<path d="M 101,96 C 84,132 62,178 44,230 L 66,214 L 78,236 C 90,192 100,144 108,106 Z" fill="url(#wo-bow-sapphire)" stroke="#a8d8ff" stroke-opacity="0.45" stroke-width="0.9"/>` +
				`<path d="M 119,96 C 136,132 158,178 176,230 L 154,214 L 142,236 C 130,192 120,144 112,106 Z" fill="url(#wo-bow-sapphire)" stroke="#a8d8ff" stroke-opacity="0.45" stroke-width="0.9"/>` +
				// Back large bow loops (midnight navy)
				`<path d="M 106,76 C 68,38 14,34 14,76 C 14,108 56,112 104,92 Z" fill="url(#wo-bow-navy)" stroke="#7094ff" stroke-opacity="0.35" stroke-width="1.1"/>` +
				`<path d="M 114,76 C 152,38 206,34 206,76 C 206,108 164,112 116,92 Z" fill="url(#wo-bow-navy)" stroke="#7094ff" stroke-opacity="0.35" stroke-width="1.1"/>` +
				// Front inner bow loops (sapphire silk + inner fold highlight)
				`<path d="M 105,80 C 76,56 36,56 36,80 C 36,104 70,104 104,90 Z" fill="url(#wo-bow-sapphire)" stroke="#bce6ff" stroke-opacity="0.52" stroke-width="1"/>` +
				`<path d="M 115,80 C 144,56 184,56 184,80 C 184,104 150,104 116,90 Z" fill="url(#wo-bow-sapphire)" stroke="#bce6ff" stroke-opacity="0.52" stroke-width="1"/>` +
				`<path d="M 48,78 C 66,70 84,74 96,84" fill="none" stroke="#d4f2ff" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round"/>` +
				`<path d="M 172,78 C 154,70 136,74 124,84" fill="none" stroke="#d4f2ff" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round"/>` +
				// Twin hanging golden diamond chains
				`<line x1="92" y1="104" x2="92" y2="128" stroke="url(#wo-gold-grad)" stroke-width="2.2"/>` +
				`<line x1="128" y1="104" x2="128" y2="128" stroke="url(#wo-gold-grad)" stroke-width="2.2"/>` +
				diamondChain(92, 128, 3, 21) +
				diamondChain(128, 128, 3, 21) +
				`<line x1="92" y1="191" x2="92" y2="208" stroke="url(#wo-gold-grad)" stroke-width="2"/>` +
				`<line x1="128" y1="191" x2="128" y2="208" stroke="url(#wo-gold-grad)" stroke-width="2"/>` +
				// Twin shimmering 4-point star charms at bottom
				`<polygon points="${starPoints(92, 224, 4, 17, 6.2)}" fill="url(#wo-bow-sapphire)" stroke="#dff4ff" stroke-opacity="0.65" stroke-width="1"/>` +
				`<polygon points="${starPoints(128, 224, 4, 17, 6.2)}" fill="url(#wo-bow-aqua)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1"/>` +
				`<polygon points="${starPoints(92, 224, 4, 6, 1.8)}" fill="#ffffff" fill-opacity="0.72"/>` +
				`<polygon points="${starPoints(128, 224, 4, 6, 1.8)}" fill="#ffffff" fill-opacity="0.82"/>` +
				// Center faceted champagne-gold 4-point star clasp
				`<polygon points="${starPoints(110, 82, 4, 34, 10.5)}" fill="url(#wo-gold-grad)" stroke="#fff6dc" stroke-opacity="0.75" stroke-width="1"/>` +
				`<polygon points="${starPoints(110, 82, 4, 19, 5.2)}" fill="#fff6da" fill-opacity="0.48"/>` +
				`</svg>`
			);
		}

		function buildCssText() {
			return `
html.${ON_CLASS},
html.${ON_CLASS} body {
	background: #0b1029 !important;
	color: #f2f5ff !important;
	color-scheme: dark !important;
	--wo-sidebar-w: 256px;
}

html.${ON_CLASS} body,
html.${ON_CLASS} body[data-ds-dark-theme] {
	--dsw-alias-bg-base: transparent !important;
	--dsw-alias-bg-layer-1: rgba(16, 24, 58, 0.72) !important;
	--dsw-alias-bg-layer-2: rgba(21, 31, 74, 0.84) !important;
	--dsw-alias-bg-layer-3: rgba(28, 41, 94, 0.90) !important;
	--dsw-alias-bg-module-platform: rgba(14, 21, 52, 0.95) !important;
	--dsw-alias-bg-overlay: rgba(14, 20, 50, 0.97) !important;
	--dsw-alias-bg-mask-drop: rgba(12, 18, 44, 0.84) !important;
	--dsw-alias-border-l1: rgba(130, 178, 255, 0.16) !important;
	--dsw-alias-border-l2: rgba(237, 213, 162, 0.24) !important;
	--dsw-alias-border-l3: rgba(118, 215, 255, 0.30) !important;
	--dsw-alias-border-l4: rgba(237, 213, 162, 0.44) !important;
	--dsw-elevation-stroke-color: rgba(130, 178, 255, 0.28) !important;
	--dsw-alias-brand-primary: #4d91ff !important;
	--dsw-alias-brand-primary-invert: #ffffff !important;
	--dsw-alias-brand-text: #96dcff !important;
	--dsw-alias-button-primary-fill: #3e5ee6 !important;
	--dsw-alias-button-primary-hover: #5372f5 !important;
	--dsw-alias-button-info-fill: #3e5ee6 !important;
	--dsw-alias-button-info-hover: #5372f5 !important;
	--dsw-alias-button-elevated-fill: rgba(24, 38, 92, 0.88) !important;
	--dsw-alias-button-floating-fill: rgba(24, 34, 78, 0.92) !important;
	--dsw-alias-button-floating-hover: rgba(38, 52, 114, 0.96) !important;
	--dsw-alias-button-tool-bar-fill: rgba(22, 32, 74, 0.86) !important;
	--dsw-alias-button-tool-bar-hover: rgba(34, 48, 108, 0.94) !important;
	--dsw-alias-interactive-bg-active: rgba(99, 197, 255, 0.22) !important;
	--dsw-alias-interactive-bg-hover: rgba(99, 197, 255, 0.14) !important;
	--dsw-alias-interactive-bg-hover-solid: #1e2c64 !important;
	--dsw-alias-label-primary: #f2f5ff !important;
	--dsw-alias-label-primary-dimmed: #b8dcff !important;
	--dsw-alias-label-primary-inverted: #0c1434 !important;
	--dsw-alias-label-secondary: #bcc8ec !important;
	--dsw-alias-label-tertiary: #8e9cc8 !important;
	--dsw-alias-label-caption: #7c8bb8 !important;
	--dsw-alias-state-business-primary: #93d8ff !important;
	--dsw-alias-state-business-tertiary: rgba(38, 66, 136, 0.76) !important;
	--dsw-alias-state-success-tertiary: rgba(24, 72, 62, 0.72) !important;
	--dsw-static-deepseek-500: #6ab0ff !important;
	--dsw-static-deepseek-200: #b8d8ff !important;
	--dsw-input-solid: #11183a !important;
	--dsw-alias-menu-group-header-fill: rgba(18, 28, 68, 0.96) !important;
	--dsw-alias-menu-icon: #b8cdf5 !important;
	--dsw-alias-markdown-tag: rgba(34, 52, 114, 0.85) !important;
	--dsw-alias-button-primary-dimmed: rgba(34, 52, 114, 0.85) !important;
	--dsw-menu-surface-fill: rgba(15, 22, 54, 0.96) !important;
	--dsw-specific-sidebar-fill: rgba(13, 19, 48, 0.74) !important;
	--dsw-specific-sidebar-glass-fill: rgba(24, 38, 92, 0.88) !important;
	--dsw-specific-sidebar-glass-hover: rgba(38, 56, 128, 0.94) !important;
	--dsw-specific-sidebar-nav-item-hover: rgba(99, 197, 255, 0.13) !important;
	--dsw-specific-sidebar-nav-item-active: rgba(118, 134, 245, 0.24) !important;
	--dsw-specific-sidebar-nav-item-active-accent: rgba(237, 213, 162, 0.22) !important;
	--dsw-specific-input-major: rgba(14, 20, 50, 0.90) !important;
	--dsw-specific-bubble: rgba(25, 36, 84, 0.80) !important;
	--dsw-specific-bubble-highlight: rgba(34, 49, 108, 0.88) !important;
	--dsw-specific-menu: rgba(15, 22, 54, 0.96) !important;
	--dsw-specific-selector: rgba(22, 32, 74, 0.92) !important;
}

html.${ON_CLASS} #root,
html.${ON_CLASS} [data-slot="root"],
html.${ON_CLASS} [data-slot="root"] > div,
html.${ON_CLASS} [class*="centerCol"],
html.${ON_CLASS} [data-phase="active"],
html.${ON_CLASS} [data-phase="hero"],
html.${ON_CLASS} [data-phase="welcome"],
html.${ON_CLASS} [data-conversation-scroll] {
	background-color: transparent !important;
	color: #f2f5ff !important;
}

html.${ON_CLASS} [data-shell-overlay] {
	--dsw-alias-bg-base: #0b112c !important;
	z-index: 1000;
}

html.${ON_CLASS} button[class*="brand"] {
	color: #eef4ff !important;
	--dsw-alias-label-primary-inverted: #0c1434 !important;
}

html.${ON_CLASS} button[class*="brand"] > svg > rect {
	fill: #72b6ff !important;
}

html.${ON_CLASS} [data-slot="sidebar"] > :first-child:not([class*="collapsed"]) button[class*="newSession"] {
	background: linear-gradient(135deg, rgba(32, 48, 112, 0.92), rgba(20, 30, 74, 0.94)) !important;
	color: #eef4ff !important;
	border: 1px solid rgba(237, 213, 162, 0.36) !important;
	box-shadow: 0 4px 14px rgba(6, 10, 28, 0.42) !important;
}

html.${ON_CLASS} [data-slot="sidebar"] > :first-child:not([class*="collapsed"]) button[class*="newSession"]:hover {
	background: linear-gradient(135deg, rgba(44, 66, 146, 0.96), rgba(28, 42, 98, 0.96)) !important;
	border-color: rgba(118, 215, 255, 0.56) !important;
}

html.${ON_CLASS} [data-slot="sidebar"] > :first-child[class*="collapsed"] button[class*="toggle"],
html.${ON_CLASS} [data-slot="sidebar"] > :first-child[class*="collapsed"] button[class*="newSession"] {
	color: #d8e8ff !important;
	background: transparent !important;
	border: none !important;
	box-shadow: none !important;
}

html.${ON_CLASS} [data-slot="sidebar"] > :first-child[class*="collapsed"] button[class*="toggle"]:hover,
html.${ON_CLASS} [data-slot="sidebar"] > :first-child[class*="collapsed"] button[class*="newSession"]:hover {
	background: rgba(118, 184, 255, 0.18) !important;
	color: #ffffff !important;
}

html.${ON_CLASS} [data-menu-material],
html.${ON_CLASS} [role="menu"],
html.${ON_CLASS} [role="listbox"] {
	--dsw-alias-menu-group-header-fill: rgba(18, 28, 68, 0.96) !important;
	--dsw-alias-menu-icon: #b8cdf5 !important;
	--dsw-menu-surface-fill: rgba(15, 22, 54, 0.96) !important;
	--dsw-specific-menu: rgba(15, 22, 54, 0.96) !important;
	--dsw-elevation-stroke-color: rgba(130, 178, 255, 0.30) !important;
	background: rgba(15, 22, 54, 0.96) !important;
	background-color: rgba(15, 22, 54, 0.96) !important;
	color: #f2f5ff !important;
	border: 1px solid rgba(130, 178, 255, 0.26) !important;
	box-shadow: 0 12px 32px rgba(4, 8, 24, 0.68) !important;
	backdrop-filter: blur(18px) saturate(130%) !important;
}

html.${ON_CLASS} [data-menu-material] [role="menuitem"],
html.${ON_CLASS} [role="menu"] [role="menuitem"],
html.${ON_CLASS} [data-menu-material] button,
html.${ON_CLASS} [role="menu"] button {
	color: #eef3ff !important;
}

html.${ON_CLASS} [data-menu-material] svg,
html.${ON_CLASS} [role="menu"] svg {
	color: #b8cdf5 !important;
}

html.${ON_CLASS} [role="dialog"],
html.${ON_CLASS} [role="alertdialog"],
html.${ON_CLASS} [aria-modal="true"] {
	--dsw-alias-bg-base: rgba(12, 18, 44, 0.96) !important;
	background-color: rgba(12, 18, 44, 0.96) !important;
	color: #f2f5ff !important;
}
html.${ON_CLASS} [data-radix-popper-content-wrapper] > :has([role="tooltip"]) {
	background: rgba(16, 24, 60, 0.96) !important;
	background-color: rgba(16, 24, 60, 0.96) !important;
	color: #eef4ff !important;
	border: 1px solid rgba(237, 213, 162, 0.36) !important;
	box-shadow: 0 6px 18px rgba(4, 8, 24, 0.55) !important;
}
html.${ON_CLASS} [data-radix-popper-content-wrapper] > :has([role="tooltip"]) * {
	color: #eef4ff !important;
}

html.${ON_CLASS} [data-phase="hero"] [class*="previewBadge"],
html.${ON_CLASS} [data-wo-preview-badge="1"] {
	background: rgba(46, 86, 176, 0.56) !important;
	color: #dff2ff !important;
	border: 1px solid rgba(138, 216, 255, 0.52) !important;
}

html.${ON_CLASS} [data-slot="root"] {
	position: relative !important;
	z-index: 1 !important;
}

html.${ON_CLASS} :not(pre) > code {
	background: rgba(28, 44, 102, 0.82) !important;
	color: #9ce6ff !important;
	border: 1px solid rgba(118, 215, 255, 0.26) !important;
	border-radius: 6px !important;
}

html.${ON_CLASS} pre {
	background: rgba(10, 15, 38, 0.88) !important;
	border: 1px solid rgba(237, 213, 162, 0.24) !important;
}

html.${ON_CLASS} [data-slot="sidebar"] > :first-child:not([class*="collapsed"]) {
	background: linear-gradient(180deg, rgba(13, 20, 52, 0.90), rgba(10, 15, 40, 0.93)) !important;
	border-right: 1px solid rgba(237, 213, 162, 0.22) !important;
}

html.${ON_CLASS} [data-composer-seat] > div,
html.${ON_CLASS} [data-slot="conversation.input"] > div {
	background: linear-gradient(155deg, rgba(20, 30, 74, 0.90), rgba(12, 18, 46, 0.93)) !important;
	border-color: rgba(237, 213, 162, 0.46) !important;
	box-shadow: 0 8px 30px rgba(6, 10, 28, 0.58), 0 0 0 1px rgba(118, 215, 255, 0.16) inset !important;
	backdrop-filter: blur(16px) !important;
	transition: border-color 0.22s ease, box-shadow 0.22s ease;
}

html.${ON_CLASS} [data-composer-seat] > div:focus-within,
html.${ON_CLASS} [data-slot="conversation.input"] > div:focus-within {
	border-color: rgba(244, 220, 168, 0.86) !important;
	box-shadow:
		0 0 0 1px rgba(244, 220, 168, 0.28),
		0 0 24px rgba(118, 198, 255, 0.24),
		0 10px 32px rgba(6, 10, 28, 0.62) !important;
}

html.${ON_CLASS} ::-webkit-scrollbar {
	width: 7px;
	height: 7px;
}
html.${ON_CLASS} ::-webkit-scrollbar-track {
	background: transparent;
}
html.${ON_CLASS} ::-webkit-scrollbar-thumb {
	background: rgba(130, 178, 255, 0.24);
	border-radius: 999px;
}
html.${ON_CLASS} ::-webkit-scrollbar-thumb:hover {
	background: rgba(237, 213, 162, 0.46);
}

html:not(.${ON_CLASS}) #${STAGE_ID} {
	display: none !important;
}

#${STAGE_ID} {
	position: fixed;
	inset: 0;
	z-index: 0;
	pointer-events: none;
	overflow: hidden;
	background:
		radial-gradient(circle at 78% 72%, rgba(86, 198, 255, 0.14) 0%, transparent 44%),
		radial-gradient(circle at 22% 24%, rgba(124, 114, 240, 0.18) 0%, transparent 48%),
		radial-gradient(circle at 52% 48%, rgba(35, 48, 108, 0.52) 0%, transparent 65%),
		linear-gradient(155deg, #0b112c 0%, #131b46 52%, #090d22 100%);
}

#${STAGE_ID} .wo-canvas {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
}

#${STAGE_ID} .wo-stage-inner {
	position: absolute;
	left: var(--wo-sidebar-w, 256px);
	top: var(--wo-top-bar-h, 40px);
	right: 0;
	bottom: 0;
	overflow: hidden;
	container-type: size;
	pointer-events: none;
}

#${STAGE_ID} .wo-chart-wrap {
	position: absolute;
	left: 50cqw;
	top: 50cqh;
	width: min(74cqh, 54cqw);
	height: min(74cqh, 54cqw);
	transform: translate(-50%, -50%);
	opacity: 0.76;
	z-index: 1;
}

#${STAGE_ID} .wo-chart-svg {
	width: 100%;
	height: 100%;
	display: block;
}

/* Left-middle floating hourglass: 1:1 Antigravity hk-hourglass-unit proportion */
#${STAGE_ID} .wo-hourglass-wrap {
	position: absolute;
	left: 12.8cqw;
	top: 52cqh;
	width: min(21cqh, 14.5cqw);
	height: min(21cqh, 14.5cqw);
	transform: translate(-50%, -50%);
	z-index: 2;
	opacity: 0.92;
}

#${STAGE_ID} .wo-hg-thread {
	position: absolute;
	left: 50%;
	bottom: 100%;
	width: 1px;
	height: min(11cqh, 8cqw);
	margin-left: -0.5px;
	background: linear-gradient(180deg, rgba(237, 213, 162, 0.20), rgba(237, 213, 162, 0.64));
}

#${STAGE_ID} .wo-hg-anchor-star {
	position: absolute;
	left: 50%;
	bottom: calc(100% + min(11cqh, 8cqw) - 7px);
	width: 14px;
	height: 14px;
	transform: translateX(-50%);
}

#${STAGE_ID} .wo-hg-glow {
	position: absolute;
	inset: -4%;
	border-radius: 50%;
	background: radial-gradient(circle, rgba(118, 184, 255, 0.16) 0%, rgba(118, 184, 255, 0.04) 48%, transparent 72%);
	animation: woAuraBreathe 6.0s ease-in-out infinite;
}

#${STAGE_ID} .wo-hg-ring {
	position: absolute;
	inset: -10%;
	width: 120%;
	height: 120%;
	overflow: visible;
	pointer-events: none;
}

#${STAGE_ID} .wo-hourglass-svg {
	position: absolute;
	left: 50%;
	top: 50%;
	height: 82%;
	width: auto;
	transform: translate(-50%, -50%);
	animation: woHgFloat 6.2s ease-in-out infinite;
	filter: drop-shadow(0 0 8px rgba(118, 215, 255, 0.22));
}

/* Top-left starry silk ribbon: 1:1 Antigravity hk-ribbon proportion */
#${STAGE_ID} .wo-ribbon-wrap {
	position: absolute;
	left: 1.2cqw;
	top: 1.4cqh;
	z-index: 2;
	pointer-events: none;
}

#${STAGE_ID} .wo-ribbon-svg {
	height: min(19cqh, 13.5cqw);
	width: auto;
	display: block;
	filter: drop-shadow(0 0 9px rgba(118, 184, 255, 0.26));
}

/* Top-right ribbon pendant: 1:1 Antigravity hk-pendant proportion */
#${STAGE_ID} .wo-pendant-wrap {
	position: absolute;
	right: 1.8cqw;
	top: 1.2cqh;
	z-index: 2;
	transform-origin: 50% 0%;
	animation: woSway 6.8s ease-in-out infinite;
	opacity: 0.94;
}

#${STAGE_ID} .wo-pendant-cord {
	position: absolute;
	left: 50%;
	top: -1.6cqh;
	width: 1.4px;
	height: 2.2cqh;
	margin-left: -0.7px;
	background: linear-gradient(180deg, rgba(242, 218, 166, 0.55), rgba(242, 218, 166, 0.92));
}

#${STAGE_ID} .wo-pendant-svg {
	position: relative;
	height: min(23cqh, 15.8cqw);
	width: auto;
	display: block;
	filter: drop-shadow(0 0 9px rgba(118, 184, 255, 0.26));
}

/* Bottom-left sleeping starry cat & breathing warm lantern: 1:1 Antigravity hk-bl-group proportion */
#${STAGE_ID} .wo-sleep-corner {
	position: absolute;
	left: 1.5cqw;
	bottom: 1.8cqh;
	z-index: 2;
	display: flex;
	align-items: flex-end;
	gap: 0.85cqw;
}

#${STAGE_ID} .wo-sleep-cat {
	position: relative;
	height: min(18.2cqh, 12.0cqw);
	width: auto;
	transform-origin: 50% 85%;
	filter: drop-shadow(0 0 10px rgba(118, 184, 255, 0.24));
	animation: woCatBreathe 5.6s ease-in-out infinite;
}

#${STAGE_ID} .wo-lantern-wrap {
	position: relative;
	margin-left: -1.1cqw;
	margin-bottom: 0.25cqh;
}

#${STAGE_ID} .wo-lantern-glow {
	position: absolute;
	left: 50%;
	top: 56%;
	width: min(16cqh, 11cqw);
	height: min(16cqh, 11cqw);
	transform: translate(-50%, -50%);
	border-radius: 50%;
	background: radial-gradient(circle, rgba(255, 232, 180, 0.28) 0%, rgba(237, 213, 162, 0.08) 45%, transparent 72%);
	animation: woLanternBreathe 5.4s ease-in-out infinite;
	pointer-events: none;
}

#${STAGE_ID} .wo-lantern-svg {
	position: relative;
	height: min(14.2cqh, 9.4cqw);
	width: auto;
	display: block;
	filter: drop-shadow(0 0 8px rgba(244, 216, 156, 0.28));
}

/* Bottom-right Whale Girl Hero + Astrolabe Halo: 1:1 Antigravity hk-hero-unit proportion */
#${STAGE_ID} .wo-hero-rig {
	position: absolute;
	right: -0.6cqw;
	bottom: 0;
	height: min(66cqh, 44cqw);
	aspect-ratio: 626 / 840;
	z-index: 3;
	overflow: visible;
	display: flex;
	align-items: flex-end;
	justify-content: center;
	transform-origin: 60% 90%;
	animation: woHeroFloat 6.8s ease-in-out infinite;
}

#${STAGE_ID} .wo-halo-back,
#${STAGE_ID} .wo-halo-front {
	position: absolute;
	left: 50%;
	top: 44%;
	width: 132%;
	height: 112%;
	transform: translate(-50%, -50%);
	pointer-events: none;
	overflow: visible;
}

#${STAGE_ID} .wo-halo-back > svg,
#${STAGE_ID} .wo-halo-front > svg {
	width: 100%;
	height: 100%;
	display: block;
}

#${STAGE_ID} .wo-halo-back { z-index: 1; }
#${STAGE_ID} .wo-hero-img {
	position: relative;
	z-index: 2;
	width: 100%;
	height: 100%;
	object-fit: contain;
	object-position: bottom center;
	opacity: 0.96;
	filter: saturate(1.06) contrast(1.03) drop-shadow(0 10px 26px rgba(10, 18, 48, 0.72));
}
#${STAGE_ID} .wo-halo-front { z-index: 3; }

#${STAGE_ID} .wo-bokeh-layer {
	position: absolute;
	inset: 0;
	z-index: 4;
	pointer-events: none;
}

#${STAGE_ID} .wo-bokeh {
	position: absolute;
	border-radius: 50%;
	filter: blur(6px);
	animation: woBokehDrift var(--dur, 12s) ease-in-out var(--delay, 0s) infinite;
}

/* Soft feather-edged reading veil behind center chat column (1:1 Antigravity hk-reading-veil) */
#${STAGE_ID} .wo-reading-veil {
	position: absolute;
	left: 50%;
	top: 16px;
	bottom: 16px;
	width: min(850px, 66cqw);
	transform: translateX(-50%);
	z-index: 4;
	pointer-events: none;
	background: linear-gradient(
		90deg,
		transparent 0%,
		rgba(11, 17, 44, 0.30) 12%,
		rgba(11, 17, 44, 0.40) 50%,
		rgba(11, 17, 44, 0.30) 88%,
		transparent 100%
	);
	-webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 5%, #000 94%, transparent 100%);
	mask-image: linear-gradient(180deg, transparent 0%, #000 5%, #000 94%, transparent 100%);
}

#${STAGE_ID} .wo-stage-frame {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	z-index: 5;
	display: block;
	pointer-events: none;
}

#${STAGE_ID} .wo-bottom-vignette {
	position: absolute;
	left: 0;
	right: 0;
	bottom: 0;
	height: 14cqh;
	z-index: 2;
	background: linear-gradient(to top, rgba(9, 13, 34, 0.62), transparent);
}

#${TOGGLE_ID} {
	position: fixed;
	top: 8px;
	right: 152px;
	z-index: 99999;
	display: inline-flex;
	align-items: center;
	gap: 5px;
	padding: 4px 11px;
	border-radius: 999px;
	font-size: 12px;
	font-weight: 600;
	line-height: 1.3;
	cursor: pointer;
	user-select: none;
	opacity: 0.72;
	border: 1px solid rgba(237, 213, 162, 0.48);
	background: rgba(18, 25, 62, 0.78);
	color: #edd5a2;
	backdrop-filter: blur(10px);
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
	transition: opacity 0.2s ease, transform 0.16s ease, background 0.16s ease, border-color 0.16s ease;
}

#${TOGGLE_ID}:hover {
	opacity: 1;
	transform: translateY(-1px);
	background: rgba(30, 42, 98, 0.92);
	border-color: rgba(118, 215, 255, 0.72);
}

html:not(.${ON_CLASS}) #${TOGGLE_ID} {
	opacity: 0.78;
	background: rgba(32, 36, 52, 0.72);
	color: #d6dcf0;
	border-color: rgba(180, 190, 220, 0.35);
}

#${STAGE_ID} .wo-spin-cw-slow {
	transform-box: fill-box;
	transform-origin: center;
	animation: woSpinCW 150s linear infinite;
}
#${STAGE_ID} .wo-spin-ccw-slow {
	transform-box: fill-box;
	transform-origin: center;
	animation: woSpinCCW 110s linear infinite;
}
#${STAGE_ID} .wo-spin-cw-med {
	transform-box: fill-box;
	transform-origin: center;
	animation: woSpinCW 68s linear infinite;
}
#${STAGE_ID} .wo-planet-bob {
	animation: woPlanetBob 7.5s ease-in-out infinite;
}
#${STAGE_ID} .wo-twinkle {
	animation: woTwinkle var(--dur, 4.5s) ease-in-out var(--delay, 0s) infinite;
}

@keyframes woSpinCW {
	from { transform: rotate(0deg); }
	to { transform: rotate(360deg); }
}
@keyframes woSpinCCW {
	from { transform: rotate(360deg); }
	to { transform: rotate(0deg); }
}
@keyframes woTwinkle {
	0%, 100% { opacity: 0.4; transform: scale(0.92); }
	50% { opacity: 1; transform: scale(1.12); }
}
@keyframes woPlanetBob {
	0%, 100% { opacity: 0.84; }
	50% { opacity: 1; }
}
@keyframes woBokehDrift {
	0%, 100% { transform: translate3d(0, 0px, 0) scale(1); opacity: 0.55; }
	50% { transform: translate3d(6px, -14px, 0) scale(1.06); opacity: 0.90; }
}
@keyframes woLanternBreathe {
	0%, 100% { opacity: 0.68; transform: translate(-50%, -50%) scale(0.94); }
	50% { opacity: 1; transform: translate(-50%, -50%) scale(1.08); }
}
@keyframes woHgFloat {
	0%, 100% { transform: translate(-50%, -50%) translateY(0px) rotate(-0.8deg); }
	50% { transform: translate(-50%, -50%) translateY(-6px) rotate(0.8deg); }
}
@keyframes woAuraBreathe {
	0%, 100% { opacity: 0.65; transform: scale(0.95); }
	50% { opacity: 1.0; transform: scale(1.06); }
}
@keyframes woCatBreathe {
	0%, 100% { transform: scaleY(1) scaleX(1); }
	50% { transform: scaleY(1.022) scaleX(0.992); }
}
@keyframes woSway {
	0%, 100% { transform: rotate(-2.2deg); }
	50% { transform: rotate(2.2deg); }
}
@keyframes woHeroFloat {
	0%, 100% { transform: translate3d(0, 0px, 0) rotate(0deg); }
	50% { transform: translate3d(0, -6px, 0) rotate(-0.45deg); }
}

@media (prefers-reduced-motion: reduce) {
	#${STAGE_ID} .wo-spin-cw-slow,
	#${STAGE_ID} .wo-spin-ccw-slow,
	#${STAGE_ID} .wo-spin-cw-med,
	#${STAGE_ID} .wo-planet-bob,
	#${STAGE_ID} .wo-twinkle,
	#${STAGE_ID} .wo-bokeh,
	#${STAGE_ID} .wo-lantern-glow,
	#${STAGE_ID} .wo-hg-glow,
	#${STAGE_ID} .wo-hourglass-svg,
	#${STAGE_ID} .wo-sleep-cat,
	#${STAGE_ID} .wo-pendant-wrap,
	#${STAGE_ID} .wo-hero-rig {
		animation: none !important;
	}
}

@container (max-width: 660px) {
	#${STAGE_ID} .wo-ribbon-wrap,
	#${STAGE_ID} .wo-hourglass-wrap,
	#${STAGE_ID} .wo-pendant-wrap { display: none; }
}
`;
		}

		function startStarCanvas(canvas) {
			const ctx = canvas.getContext("2d");
			if (!ctx) return () => {};

			const staticCanvas = document.createElement("canvas");
			const sctx = staticCanvas.getContext("2d");
			const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

			let rafId = 0;
			let w = 0;
			let h = 0;
			let dpr = 1;
			const twinkleStars = [];
			const meteors = [];
			const palette = ["#f7f2dc", "#edd5a2", "#7be2ff", "#9894f2", "#ffffff"];

			function drawTrellis(c) {
				c.save();
				c.strokeStyle = "rgba(128, 175, 255, 0.036)";
				c.lineWidth = 1;
				const step = 64;
				for (let x = -h; x < w + h; x += step) {
					c.beginPath();
					c.moveTo(x, 0);
					c.lineTo(x + h, h);
					c.stroke();
					c.beginPath();
					c.moveTo(x, h);
					c.lineTo(x + h, 0);
					c.stroke();
				}
				c.restore();
			}

			function drawWhaleConstellation(c) {
				const ox = Math.min(w * 0.34, 420);
				const oy = 96;
				const pts = [
					[0, 36], [26, 16], [62, 12], [90, 26], [102, 52],
					[78, 70], [34, 68], [8, 52], [-18, 28], [-28, 8], [-6, 22]
				];
				c.save();
				c.strokeStyle = "rgba(126, 218, 255, 0.24)";
				c.lineWidth = 1;
				c.beginPath();
				pts.forEach(([px, py], idx) => {
					if (idx === 0) c.moveTo(ox + px, oy + py);
					else c.lineTo(ox + px, oy + py);
				});
				c.closePath();
				c.stroke();
				pts.forEach(([px, py]) => {
					c.fillStyle = "rgba(237, 213, 162, 0.72)";
					c.beginPath();
					c.arc(ox + px, oy + py, 1.8, 0, Math.PI * 2);
					c.fill();
				});
				c.restore();
			}

			function rebuildStaticAndStars() {
				twinkleStars.length = 0;
				const staticCount = Math.min(1100, Math.max(420, Math.floor((w * h) / 2100)));
				const twinkleCount = Math.min(200, Math.max(85, Math.floor((w * h) / 11000)));
				if (sctx) {
					sctx.clearRect(0, 0, w, h);
					drawTrellis(sctx);
					drawWhaleConstellation(sctx);
					for (let i = 0; i < staticCount; i++) {
						sctx.globalAlpha = 0.16 + Math.random() * 0.56;
						sctx.fillStyle = palette[Math.floor(Math.random() * palette.length)];
						const r = 0.5 + Math.random() * 1.0;
						sctx.beginPath();
						sctx.arc(Math.random() * w, Math.random() * h, r, 0, Math.PI * 2);
						sctx.fill();
					}
					sctx.globalAlpha = 1;
				}
				for (let i = 0; i < twinkleCount; i++) {
					twinkleStars.push({
						x: Math.random() * w,
						y: Math.random() * h,
						r: 1.2 + Math.random() * 1.4,
						baseA: 0.35 + Math.random() * 0.55,
						speed: 0.6 + Math.random() * 1.8,
						phase: Math.random() * Math.PI * 2,
						color: palette[Math.floor(Math.random() * palette.length)]
					});
				}
			}

			function renderStaticOnce() {
				ctx.clearRect(0, 0, w, h);
				if (sctx) ctx.drawImage(staticCanvas, 0, 0, w, h);
				for (let i = 0; i < twinkleStars.length; i++) {
					const s = twinkleStars[i];
					ctx.globalAlpha = s.baseA;
					ctx.fillStyle = s.color;
					ctx.beginPath();
					ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
					ctx.fill();
				}
				ctx.globalAlpha = 1;
			}

			function resize() {
				dpr = Math.min(window.devicePixelRatio || 1, 2);
				w = window.innerWidth;
				h = window.innerHeight;
				const pw = Math.max(1, Math.floor(w * dpr));
				const ph = Math.max(1, Math.floor(h * dpr));
				canvas.width = pw;
				canvas.height = ph;
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				staticCanvas.width = pw;
				staticCanvas.height = ph;
				if (sctx) sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				rebuildStaticAndStars();
				renderStaticOnce();
			}

			let lastDraw = 0;
			let lastMeteorAt = 0;
			function tick(now) {
				if (!reduceMotion && !document.hidden && document.documentElement.classList.contains(ON_CLASS) && now - lastDraw >= 40) {
					lastDraw = now;
					ctx.clearRect(0, 0, w, h);
					if (sctx) ctx.drawImage(staticCanvas, 0, 0, w, h);
					const t = now * 0.001;
					for (let i = 0; i < twinkleStars.length; i++) {
						const s = twinkleStars[i];
						ctx.globalAlpha = s.baseA * (0.50 + 0.50 * Math.sin(t * s.speed + s.phase));
						ctx.fillStyle = s.color;
						ctx.beginPath();
						ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
						ctx.fill();
					}
					ctx.globalAlpha = 1;

					if (now - lastMeteorAt > 4800 && meteors.length < 2) {
						lastMeteorAt = now;
						meteors.push({
							x: w * (0.45 + Math.random() * 0.45),
							y: h * (0.04 + Math.random() * 0.25),
							vx: -(5 + Math.random() * 4),
							vy: 2.2 + Math.random() * 2,
							life: 1
						});
					}
					for (let i = meteors.length - 1; i >= 0; i--) {
						const m = meteors[i];
						m.x += m.vx;
						m.y += m.vy;
						m.life -= 0.024;
						if (m.life <= 0) {
							meteors.splice(i, 1);
							continue;
						}
						const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
						grad.addColorStop(0, `rgba(140, 232, 255, ${m.life.toFixed(2)})`);
						grad.addColorStop(1, "rgba(140, 232, 255, 0)");
						ctx.strokeStyle = grad;
						ctx.lineWidth = 1.6;
						ctx.beginPath();
						ctx.moveTo(m.x, m.y);
						ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14);
						ctx.stroke();
					}
				}
				if (!reduceMotion) rafId = window.requestAnimationFrame(tick);
			}

			resize();
			window.addEventListener("resize", resize);
			if (!reduceMotion) rafId = window.requestAnimationFrame(tick);

			return () => {
				window.cancelAnimationFrame(rafId);
				window.removeEventListener("resize", resize);
			};
		}

		function apply(ctx) {
			const docEl = document.documentElement;
			const saved = (() => {
				try {
					return localStorage.getItem(STORAGE_KEY);
				} catch {
					return null;
				}
			})();
			const initialOn = saved !== "0";

			const styleEl = document.createElement("style");
			styleEl.id = STYLE_ID;
			styleEl.textContent = buildCssText();
			document.head.appendChild(styleEl);

			const stage = document.createElement("div");
			stage.id = STAGE_ID;
			stage.setAttribute("aria-hidden", "true");

			const canvas = document.createElement("canvas");
			canvas.className = "wo-canvas";

			const stageInner = document.createElement("div");
			stageInner.className = "wo-stage-inner";

			const chartWrap = document.createElement("div");
			chartWrap.className = "wo-chart-wrap";
			chartWrap.innerHTML = buildCelestialChartSvg();

			const ribbonWrap = document.createElement("div");
			ribbonWrap.className = "wo-ribbon-wrap";
			ribbonWrap.innerHTML = buildTopLeftRibbonSvg();

			const hourglassWrap = document.createElement("div");
			hourglassWrap.className = "wo-hourglass-wrap";
			hourglassWrap.innerHTML =
				`<div class="wo-hg-thread"></div>` +
				`<svg class="wo-hg-anchor-star" viewBox="-10 -10 20 20" aria-hidden="true"><polygon points="${starPoints(0, 0, 4, 7.5, 2.1)}" fill="#edd5a2" fill-opacity="0.88"/></svg>` +
				`<div class="wo-hg-glow"></div>` +
				buildHourglassRingSvg() +
				buildHourglassSvg();

			const pendantWrap = document.createElement("div");
			pendantWrap.className = "wo-pendant-wrap";
			pendantWrap.innerHTML = `<div class="wo-pendant-cord"></div>` + buildPendantSvg();

			const sleepCorner = document.createElement("div");
			sleepCorner.className = "wo-sleep-corner";
			const sleepCat = document.createElement("img");
			sleepCat.className = "wo-sleep-cat";
			sleepCat.src = assetUrl("sleep_whale.webp");
			sleepCat.alt = "";
			const lanternWrap = document.createElement("div");
			lanternWrap.className = "wo-lantern-wrap";
			lanternWrap.innerHTML = `<div class="wo-lantern-glow"></div>` + buildLanternSvg();
			sleepCorner.append(sleepCat, lanternWrap);

			const heroRig = document.createElement("div");
			heroRig.className = "wo-hero-rig";
			const haloBack = document.createElement("div");
			haloBack.className = "wo-halo-back";
			haloBack.innerHTML = buildAstrolabeSvg(false);
			const heroImg = document.createElement("img");
			heroImg.className = "wo-hero-img";
			heroImg.src = assetUrl("hero.webp");
			heroImg.alt = "";
			const haloFront = document.createElement("div");
			haloFront.className = "wo-halo-front";
			haloFront.innerHTML = buildAstrolabeSvg(true);
			heroRig.append(haloBack, heroImg, haloFront);

			const bokehWrap = document.createElement("div");
			bokehWrap.innerHTML = buildBokehHtml();

			const readingVeil = document.createElement("div");
			readingVeil.className = "wo-reading-veil";

			const stageFrameWrap = document.createElement("div");
			stageFrameWrap.innerHTML = buildStageFrameSvg();

			const vignette = document.createElement("div");
			vignette.className = "wo-bottom-vignette";

			stageInner.append(
				chartWrap,
				ribbonWrap,
				hourglassWrap,
				pendantWrap,
				sleepCorner,
				heroRig,
				vignette,
				bokehWrap.firstElementChild,
				readingVeil,
				stageFrameWrap.firstElementChild
			);
			stage.append(canvas, stageInner);
			document.body.prepend(stage);

			const toggleBtn = document.createElement("button");
			toggleBtn.id = TOGGLE_ID;
			toggleBtn.type = "button";
			toggleBtn.title = "切换 鲸海星轨皮肤 / 原版界面";

			const hadNativeDark = document.body.hasAttribute("data-ds-dark-theme");

			function setEnabled(on) {
				docEl.classList.toggle(ON_CLASS, on);
				if (on) {
					document.body.setAttribute("data-ds-dark-theme", "");
				} else if (!hadNativeDark) {
					document.body.removeAttribute("data-ds-dark-theme");
				}
				toggleBtn.textContent = on ? "✦ 鲸海星轨" : "✧ 原版";
				try {
					localStorage.setItem(STORAGE_KEY, on ? "1" : "0");
				} catch {}
			}

			toggleBtn.addEventListener("click", () => {
				setEnabled(!docEl.classList.contains(ON_CLASS));
			});
			document.body.appendChild(toggleBtn);
			setEnabled(initialOn);

			let observedSidebar = null;
			const syncSidebar = () => {
				const pane = document.querySelector("[data-slot='sidebar'] > :first-child");
				if (pane) {
					const w = Math.round(pane.getBoundingClientRect().width);
					if (w >= 0) docEl.style.setProperty("--wo-sidebar-w", `${w}px`);
				}
			};
			const tagSpecialBadges = () => {
				if (!docEl.classList.contains(ON_CLASS)) return;
				const hero = document.querySelector("[data-phase='hero'], [data-phase='welcome'], [data-slot='root']") || document.body;
				if (hero) {
					hero.querySelectorAll("span, div").forEach((el) => {
						if (el.children.length === 0 && el.textContent && el.textContent.trim() === "预览版") {
							if (el.getAttribute("data-wo-preview-badge") !== "1") {
								el.setAttribute("data-wo-preview-badge", "1");
							}
						}
					});
				}
			};
			const resizeObs = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSidebar) : null;
			const mutObs = new MutationObserver(() => {
				const pane = document.querySelector("[data-slot='sidebar'] > :first-child");
				if (pane && pane !== observedSidebar) {
					resizeObs?.disconnect();
					observedSidebar = pane;
					resizeObs?.observe(pane);
					syncSidebar();
				}
				tagSpecialBadges();
			});
			mutObs.observe(document.body, { childList: true, subtree: true });
			syncSidebar();
			tagSpecialBadges();

			const stopCanvas = startStarCanvas(canvas);

			ctx.effect(() => () => {
				stopCanvas();
				mutObs.disconnect();
				resizeObs?.disconnect();
				docEl.classList.remove(ON_CLASS);
				if (!hadNativeDark) document.body.removeAttribute("data-ds-dark-theme");
				docEl.style.removeProperty("--wo-sidebar-w");
				styleEl.remove();
				stage.remove();
				toggleBtn.remove();
			}, "ui-skin-whale-orbit: cleanup");
		}

		exports.apply = apply;
		return module.exports;
	}
});
