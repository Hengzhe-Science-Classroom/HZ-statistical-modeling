window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Censoring & Survival Functions',
    subtitle: 'Introduction to Time-to-Event Data',
    sections: [
        // ============================================================
        // Section 1: Survival Data and Types of Censoring
        // ============================================================
        {
            id: 'ch13-sec01',
            title: 'Survival Data and Types of Censoring',
            content: `
                <h2>Survival Data and Types of Censoring</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Roadmap</div>
                    <div class="env-body">
                        <p>Survival analysis is the branch of statistics concerned with analyzing
                        time-to-event data. Unlike standard regression, the key challenge here is
                        <strong>incomplete observation</strong>: we often do not observe the exact
                        event time for every subject. This chapter introduces the fundamental
                        concepts of censoring, the survival function \\(S(t)\\), the hazard function
                        \\(h(t)\\), and the two most important nonparametric estimators: the
                        Kaplan-Meier and Nelson-Aalen estimators.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why Survival Analysis?</div>
                    <div class="env-body">
                        <p>Consider a clinical trial tracking time until disease relapse. Some
                        patients relapse during the study, but others are still healthy when the
                        study ends, or they drop out for unrelated reasons. We <em>know</em> their
                        true relapse time exceeds the last observed time, but we do not know the
                        exact value. Naively discarding these incomplete observations, or treating
                        their last observation time as the event time, introduces severe bias.
                        Survival analysis provides a principled framework for using all available
                        information.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.1 (Survival Time and Event Indicator)</div>
                    <div class="env-body">
                        <p>Let \\(T^* \\geq 0\\) be the true (possibly unobserved) time to the event
                        of interest, and let \\(C \\geq 0\\) be the censoring time. We observe:</p>
                        \\[
                            T = \\min(T^*, C), \\qquad \\delta = \\mathbf{1}(T^* \\leq C).
                        \\]
                        <p>Here \\(T\\) is the observed time and \\(\\delta\\) is the
                        <strong>event indicator</strong>: \\(\\delta = 1\\) if the event was observed,
                        and \\(\\delta = 0\\) if the observation was censored.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.2 (Types of Censoring)</div>
                    <div class="env-body">
                        <p><strong>Right censoring.</strong> The event time \\(T^*\\) is known only
                        to exceed some value: \\(T^* > C\\). This is the most common type in
                        practice.</p>
                        <ul>
                            <li><em>Type I (fixed)</em>: The censoring time \\(C\\) is fixed in
                            advance (e.g., end of study at time \\(\\tau\\)).</li>
                            <li><em>Type II</em>: The study continues until a predetermined number
                            \\(r\\) of events have been observed.</li>
                            <li><em>Random censoring</em>: Each subject has a random censoring time
                            \\(C_i\\), typically assumed independent of \\(T_i^*\\).</li>
                        </ul>
                        <p><strong>Left censoring.</strong> The event is known to have occurred
                        before observation began: \\(T^* < L\\) for some time \\(L\\).</p>
                        <p><strong>Interval censoring.</strong> The event is known to have occurred
                        within an interval \\((L, R]\\), but the exact time is unknown.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Independent Censoring Assumption)</div>
                    <div class="env-body">
                        <p>Most survival methods require that the censoring mechanism is
                        <strong>non-informative</strong>, meaning that \\(T^*\\) and \\(C\\) are
                        independent (possibly conditional on covariates). This means that being
                        censored at time \\(c\\) carries no information about the event time beyond
                        the fact that \\(T^* > c\\). Violations of this assumption (e.g., sicker
                        patients dropping out sooner) can lead to severely biased estimates.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 13.1 (Clinical Trial)</div>
                    <div class="env-body">
                        <p>A clinical trial enrolls 6 patients and follows them for 24 months.
                        The observed data are:</p>
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="padding:4px 8px;text-align:left;">Patient</th>
                                <th style="padding:4px 8px;text-align:center;">Time (months)</th>
                                <th style="padding:4px 8px;text-align:center;">Status</th>
                            </tr>
                            <tr><td style="padding:4px 8px;">A</td><td style="padding:4px 8px;text-align:center;">5</td><td style="padding:4px 8px;text-align:center;">Event</td></tr>
                            <tr><td style="padding:4px 8px;">B</td><td style="padding:4px 8px;text-align:center;">8</td><td style="padding:4px 8px;text-align:center;">Censored (lost to follow-up)</td></tr>
                            <tr><td style="padding:4px 8px;">C</td><td style="padding:4px 8px;text-align:center;">12</td><td style="padding:4px 8px;text-align:center;">Event</td></tr>
                            <tr><td style="padding:4px 8px;">D</td><td style="padding:4px 8px;text-align:center;">15</td><td style="padding:4px 8px;text-align:center;">Event</td></tr>
                            <tr><td style="padding:4px 8px;">E</td><td style="padding:4px 8px;text-align:center;">22</td><td style="padding:4px 8px;text-align:center;">Censored (withdrew consent)</td></tr>
                            <tr><td style="padding:4px 8px;">F</td><td style="padding:4px 8px;text-align:center;">24</td><td style="padding:4px 8px;text-align:center;">Censored (end of study)</td></tr>
                        </table>
                        <p>Patient A, C, and D experienced the event (\\(\\delta = 1\\)). Patients
                        B, E, and F are right-censored (\\(\\delta = 0\\)) for different reasons:
                        loss to follow-up, withdrawal of consent, and administrative censoring
                        (study end), respectively. All three censoring mechanisms are examples of
                        right censoring.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (Naive Approaches Fail)</div>
                    <div class="env-body">
                        <p>Two tempting but incorrect approaches:</p>
                        <ul>
                            <li><strong>Drop censored observations:</strong> This discards valuable
                            information and biases the estimated survival time downward (since
                            longer-surviving subjects are more likely to be censored).</li>
                            <li><strong>Treat censored times as event times:</strong> This also
                            biases estimates downward, since the true event time exceeds the
                            observed censoring time.</li>
                        </ul>
                        <p>Proper survival methods handle censoring by using the partial
                        information provided by each censored observation.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a study of time to first job after graduation, a researcher follows 100 graduates for 12 months. At the end of 12 months, 30 graduates have not yet found a job. (a) What type of censoring is present? (b) Is it Type I, Type II, or random censoring? (c) Under what conditions might the independent censoring assumption be violated?',
                    hint: 'Think about what determines the censoring time. Is it the same for everyone? Could employability be related to leaving the study?',
                    solution: '(a) <strong>Right censoring</strong>, since we know only that \\(T^* > 12\\) months for the 30 graduates who have not found a job. (b) <strong>Type I censoring</strong>, because the censoring time \\(C = 12\\) months is fixed and predetermined by the study design. (c) The independent censoring assumption would be violated if, for example, graduates who have difficulty finding jobs are also more likely to drop out of the study (e.g., due to relocation or discouragement). In that case, the censoring time \\(C\\) would be correlated with the true event time \\(T^*\\), and standard methods would give biased results.'
                },
                {
                    question: 'A dental study tracks the time until cavity formation. Some children are found to already have cavities at their first dental visit. Other children develop cavities between scheduled visits (every 6 months). (a) Identify the types of censoring present. (b) For a child who has no cavity at 12 months but has one at 18 months, express the available information about \\(T^*\\) using inequalities.',
                    hint: 'Consider what we know about the event time for a child who already has a cavity at the first visit versus one who develops it between visits.',
                    solution: '(a) Two types of censoring are present. Children who already have cavities at their first dental visit are <strong>left censored</strong>: we know \\(T^* < L\\) where \\(L\\) is the time of the first visit. Children who develop cavities between visits are <strong>interval censored</strong>: we know \\(T^*\\) falls within a window \\((L_j, R_j]\\) between consecutive visits. (b) For the child with no cavity at 12 months but a cavity at 18 months, we have \\(12 < T^* \\leq 18\\). This is an interval-censored observation.'
                }
            ]
        },

        // ============================================================
        // Section 2: The Survival Function S(t)
        // ============================================================
        {
            id: 'ch13-sec02',
            title: 'The Survival Function S(t)',
            content: `
                <h2>The Survival Function \\(S(t)\\)</h2>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.3 (Survival Function)</div>
                    <div class="env-body">
                        <p>The <strong>survival function</strong> (or reliability function) of a
                        non-negative random variable \\(T\\) is defined as:</p>
                        \\[
                            S(t) = P(T > t) = 1 - F(t),
                        \\]
                        <p>where \\(F(t) = P(T \\leq t)\\) is the cumulative distribution function.
                        Key properties:</p>
                        <ul>
                            <li>\\(S(0) = 1\\) (everyone is "alive" at time 0).</li>
                            <li>\\(S(t)\\) is non-increasing in \\(t\\).</li>
                            <li>\\(\\lim_{t \\to \\infty} S(t) = 0\\) (the event eventually occurs
                            for all subjects, in the absence of a cure fraction).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.4 (Density and Survival)</div>
                    <div class="env-body">
                        <p>If \\(T\\) has a probability density function \\(f(t)\\), then:</p>
                        \\[
                            f(t) = -\\frac{dS(t)}{dt}, \\qquad S(t) = \\int_t^\\infty f(u)\\,du.
                        \\]
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 13.2 (Common Survival Distributions)</div>
                    <div class="env-body">
                        <p><strong>Exponential</strong> with rate \\(\\lambda > 0\\):</p>
                        \\[
                            S(t) = e^{-\\lambda t}, \\quad f(t) = \\lambda e^{-\\lambda t}, \\quad t \\geq 0.
                        \\]
                        <p>The exponential distribution has the <em>memoryless property</em>:
                        \\(P(T > s + t \\mid T > s) = P(T > t)\\).</p>

                        <p><strong>Weibull</strong> with scale \\(\\lambda > 0\\) and shape \\(k > 0\\):</p>
                        \\[
                            S(t) = e^{-(\\lambda t)^k}, \\quad f(t) = k\\lambda(\\lambda t)^{k-1}e^{-(\\lambda t)^k}.
                        \\]
                        <p>When \\(k = 1\\), this reduces to the exponential. When \\(k > 1\\), the
                        hazard increases over time; when \\(k < 1\\), it decreases.</p>

                        <p><strong>Log-normal</strong>: \\(\\log T \\sim N(\\mu, \\sigma^2)\\), so:</p>
                        \\[
                            S(t) = 1 - \\Phi\\!\\left(\\frac{\\log t - \\mu}{\\sigma}\\right),
                        \\]
                        <p>where \\(\\Phi\\) is the standard normal CDF. The log-normal survival
                        curve has a characteristic sigmoidal shape on a log-time scale.</p>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 13.1 (Mean Survival Time)</div>
                    <div class="env-body">
                        <p>If \\(T \\geq 0\\) has survival function \\(S(t)\\), then:</p>
                        \\[
                            E[T] = \\int_0^\\infty S(t)\\,dt,
                        \\]
                        <p>provided the integral converges.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>For a non-negative random variable \\(T\\),</p>
                        \\[
                            E[T] = \\int_0^\\infty t\\,f(t)\\,dt = \\int_0^\\infty t\\left(-\\frac{dS}{dt}\\right)dt.
                        \\]
                        <p>Integrating by parts with \\(u = t\\) and \\(dv = -dS\\):</p>
                        \\[
                            E[T] = \\left[-tS(t)\\right]_0^\\infty + \\int_0^\\infty S(t)\\,dt.
                        \\]
                        <p>Under the assumption that \\(\\lim_{t \\to \\infty} tS(t) = 0\\) (which
                        holds whenever \\(E[T] < \\infty\\)), the boundary term vanishes and we
                        obtain \\(E[T] = \\int_0^\\infty S(t)\\,dt\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.5 (Median Survival Time)</div>
                    <div class="env-body">
                        <p>The <strong>median survival time</strong> is defined as:</p>
                        \\[
                            t_{0.5} = \\inf\\{t : S(t) \\leq 0.5\\}.
                        \\]
                        <p>More generally, the \\(p\\)-th quantile of the survival distribution is
                        \\(t_p = S^{-1}(1 - p)\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch13-survival-curves"></div>
            `,
            visualizations: [
                {
                    id: 'ch13-survival-curves',
                    title: 'Survival Curves for Different Distributions',
                    description: 'Compare survival functions \\(S(t)\\) for exponential, Weibull, and log-normal distributions. Adjust parameters to see how the shape of the survival curve changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 40,
                            originX: 60, originY: 360
                        });

                        var lambdaVal = 0.5;
                        var kVal = 1.5;
                        var muVal = 1.0;
                        var sigmaVal = 0.8;

                        function weibullS(t, lam, k) {
                            if (t < 0) return 1;
                            return Math.exp(-Math.pow(lam * t, k));
                        }

                        function exponentialS(t, lam) {
                            if (t < 0) return 1;
                            return Math.exp(-lam * t);
                        }

                        function lognormalS(t, mu, sigma) {
                            if (t <= 0) return 1;
                            var z = (Math.log(t) - mu) / sigma;
                            return 1 - VizEngine.normalCDF(z);
                        }

                        function draw() {
                            viz.clear();

                            var ctx = viz.ctx;
                            // Draw grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 12; gx += 2) {
                                var sx = viz.toScreen(gx, 0)[0];
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = 0; gy <= 1; gy += 0.2) {
                                var sy = viz.toScreen(0, gy * 8)[1];
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(viz.width - 10, 360); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(60, 20); ctx.stroke();

                            // Tick labels on x-axis (time)
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 0; tx <= 12; tx += 2) {
                                var sxt = viz.toScreen(tx, 0)[0];
                                ctx.fillText(tx, sxt, 365);
                            }

                            // Tick labels on y-axis (S(t))
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 0; ty <= 1.01; ty += 0.2) {
                                var syt = viz.toScreen(0, ty * 8)[1];
                                ctx.fillText(ty.toFixed(1), 55, syt);
                            }

                            // Axis labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Time t', viz.width / 2 + 20, 382);

                            ctx.save();
                            ctx.translate(18, viz.height / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textBaseline = 'middle';
                            ctx.fillText('S(t)', 0, 0);
                            ctx.restore();

                            // Scale: y-axis maps [0,1] to [0,8] in math coords
                            // Exponential
                            viz.drawFunction(function(t) {
                                return exponentialS(t, lambdaVal) * 8;
                            }, 0, 12, viz.colors.blue, 2.5, 300);

                            // Weibull
                            viz.drawFunction(function(t) {
                                return weibullS(t, lambdaVal, kVal) * 8;
                            }, 0, 12, viz.colors.orange, 2.5, 300);

                            // Log-normal
                            viz.drawFunction(function(t) {
                                return lognormalS(t, muVal, sigmaVal) * 8;
                            }, 0.01, 12, viz.colors.green, 2.5, 300);

                            // Median line
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            var medY = viz.toScreen(0, 0.5 * 8)[1];
                            ctx.beginPath(); ctx.moveTo(60, medY); ctx.lineTo(viz.width - 10, medY); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('S(t) = 0.5', viz.width - 75, medY - 8);

                            // Legend
                            var lx = viz.width - 170;
                            var ly = 30;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(lx, ly - 2, 20, 4);
                            ctx.fillText('Exponential', lx + 26, ly);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(lx, ly + 18, 20, 4);
                            ctx.fillText('Weibull', lx + 26, ly + 20);

                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(lx, ly + 38, 20, 4);
                            ctx.fillText('Log-normal', lx + 26, ly + 40);
                        }

                        draw();

                        VizEngine.createSlider(controls, '\u03bb (rate/scale)', 0.1, 2.0, lambdaVal, 0.1, function(v) {
                            lambdaVal = v; draw();
                        });
                        VizEngine.createSlider(controls, 'k (Weibull shape)', 0.3, 3.0, kVal, 0.1, function(v) {
                            kVal = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03bc (log-normal loc)', -1.0, 3.0, muVal, 0.1, function(v) {
                            muVal = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03c3 (log-normal scale)', 0.2, 2.0, sigmaVal, 0.1, function(v) {
                            sigmaVal = v; draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(T \\sim \\text{Exp}(\\lambda)\\). (a) Compute the median survival time in terms of \\(\\lambda\\). (b) Show that the mean survival time is \\(1/\\lambda\\) by evaluating \\(\\int_0^\\infty S(t)\\,dt\\). (c) For \\(\\lambda = 0.1\\) (per month), compute the probability of surviving at least 12 months.',
                    hint: 'For the median, solve \\(S(t_{0.5}) = 0.5\\). For the mean, integrate \\(e^{-\\lambda t}\\).',
                    solution: '(a) We solve \\(S(t_{0.5}) = e^{-\\lambda t_{0.5}} = 0.5\\), giving \\(t_{0.5} = \\frac{\\ln 2}{\\lambda}\\). (b) \\(E[T] = \\int_0^\\infty e^{-\\lambda t}\\,dt = \\left[-\\frac{1}{\\lambda}e^{-\\lambda t}\\right]_0^\\infty = \\frac{1}{\\lambda}\\). (c) \\(S(12) = e^{-0.1 \\times 12} = e^{-1.2} \\approx 0.3012\\). There is about a 30.1% chance of surviving at least 12 months.'
                },
                {
                    question: 'Let \\(T\\) follow a Weibull distribution with survival function \\(S(t) = e^{-(\\lambda t)^k}\\). (a) Find the density \\(f(t)\\). (b) Show that when \\(k = 1\\), this reduces to the exponential distribution. (c) For \\(\\lambda = 0.2\\) and \\(k = 2\\), compute \\(S(5)\\) and the median survival time.',
                    hint: 'Differentiate \\(S(t)\\) to get \\(f(t) = -S\'(t)\\). For the median, solve \\(e^{-(\\lambda t)^k} = 0.5\\).',
                    solution: '(a) \\(f(t) = -\\frac{d}{dt}e^{-(\\lambda t)^k} = k\\lambda^k t^{k-1} e^{-(\\lambda t)^k}\\) for \\(t \\geq 0\\). (b) When \\(k = 1\\): \\(f(t) = \\lambda e^{-\\lambda t}\\), which is the exponential density with rate \\(\\lambda\\). (c) \\(S(5) = e^{-(0.2 \\times 5)^2} = e^{-1} \\approx 0.3679\\). For the median: \\(e^{-(0.2 t)^2} = 0.5\\) implies \\((0.2t)^2 = \\ln 2\\), so \\(t_{0.5} = \\frac{\\sqrt{\\ln 2}}{0.2} = 5\\sqrt{\\ln 2} \\approx 4.163\\) time units.'
                }
            ]
        },

        // ============================================================
        // Section 3: The Hazard Function h(t)
        // ============================================================
        {
            id: 'ch13-sec03',
            title: 'The Hazard Function h(t)',
            content: `
                <h2>The Hazard Function \\(h(t)\\)</h2>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.6 (Hazard Function)</div>
                    <div class="env-body">
                        <p>The <strong>hazard function</strong> (or hazard rate, or force of
                        mortality) is defined as:</p>
                        \\[
                            h(t) = \\lim_{\\Delta t \\to 0^+} \\frac{P(t \\leq T < t + \\Delta t \\mid T \\geq t)}{\\Delta t}.
                        \\]
                        <p>Intuitively, \\(h(t)\\,\\Delta t\\) is approximately the probability
                        of the event occurring in the short interval \\([t, t + \\Delta t)\\),
                        given survival up to time \\(t\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 13.1 (Relationships Between \\(S\\), \\(f\\), \\(h\\), and \\(H\\))</div>
                    <div class="env-body">
                        <p>The hazard function, survival function, density, and cumulative hazard
                        are related by:</p>
                        \\[
                            h(t) = \\frac{f(t)}{S(t)} = -\\frac{d}{dt}\\ln S(t),
                        \\]
                        \\[
                            H(t) = \\int_0^t h(u)\\,du = -\\ln S(t),
                        \\]
                        \\[
                            S(t) = \\exp\\!\\left(-\\int_0^t h(u)\\,du\\right) = e^{-H(t)}.
                        \\]
                        <p>Here \\(H(t)\\) is the <strong>cumulative hazard function</strong>.
                        Given any one of \\(\\{S, f, h, H\\}\\), the other three are determined.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>By definition of conditional probability:</p>
                        \\[
                            h(t) = \\lim_{\\Delta t \\to 0^+} \\frac{P(t \\leq T < t+\\Delta t)}{\\Delta t \\cdot P(T \\geq t)} = \\frac{f(t)}{S(t)}.
                        \\]
                        <p>Since \\(f(t) = -S'(t)\\), we have \\(h(t) = -S'(t)/S(t) = -\\frac{d}{dt}\\ln S(t)\\). Integrating both sides from 0 to \\(t\\):</p>
                        \\[
                            \\int_0^t h(u)\\,du = -\\ln S(t) + \\ln S(0) = -\\ln S(t),
                        \\]
                        <p>since \\(S(0) = 1\\). Therefore \\(S(t) = e^{-H(t)}\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 13.3 (Hazard Functions of Common Distributions)</div>
                    <div class="env-body">
                        <p><strong>Exponential:</strong> \\(h(t) = \\lambda\\) (constant). This is
                        the only continuous distribution with a constant hazard rate, reflecting
                        the memoryless property.</p>
                        <p><strong>Weibull:</strong> \\(h(t) = k\\lambda^k t^{k-1}\\).</p>
                        <ul>
                            <li>\\(k > 1\\): increasing hazard (aging, wear-out).</li>
                            <li>\\(k < 1\\): decreasing hazard (early failures, infant mortality).</li>
                            <li>\\(k = 1\\): constant hazard (exponential).</li>
                        </ul>
                        <p><strong>Bathtub curve:</strong> Many real systems exhibit a hazard that
                        decreases initially (burn-in), then stabilizes, then increases (wear-out).
                        This is not captured by a single Weibull but can be modeled by mixtures
                        or piecewise hazards.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Interpreting the Hazard</div>
                    <div class="env-body">
                        <p>The hazard function is <em>not</em> a probability (it can exceed 1),
                        but rather an <em>instantaneous rate</em>. It answers the question: "Given
                        that a subject has survived to time \\(t\\), how likely is the event to
                        occur in the next instant?" A higher hazard means higher instantaneous
                        risk. The cumulative hazard \\(H(t)\\) accumulates this risk over time.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch13-hazard-functions"></div>
            `,
            visualizations: [
                {
                    id: 'ch13-hazard-functions',
                    title: 'Hazard Functions: Constant, Increasing, Decreasing, and Bathtub',
                    description: 'Explore different hazard function shapes. The Weibull shape parameter \\(k\\) controls whether the hazard is increasing (\\(k>1\\)), constant (\\(k=1\\)), or decreasing (\\(k<1\\)). A bathtub curve combines all three phases.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 40,
                            originX: 60, originY: 360
                        });

                        var lambdaVal = 0.3;
                        var kVal = 2.0;
                        var showBathtub = true;

                        function weibullHazard(t, lam, k) {
                            if (t <= 0) return 0;
                            return k * Math.pow(lam, k) * Math.pow(t, k - 1);
                        }

                        function bathtubHazard(t) {
                            // Combine decreasing + constant + increasing
                            var infant = 0.5 * Math.exp(-1.5 * t);
                            var constant = 0.05;
                            var wearout = 0.001 * Math.pow(t, 2.5);
                            return infant + constant + wearout;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var yScale = 8; // maps [0, 1.0] hazard to [0, 8] math coords
                            var tMax = 10;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= tMax; gx += 2) {
                                var sx = viz.toScreen(gx, 0)[0];
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = 0; gy <= 1.0; gy += 0.2) {
                                var sy = viz.toScreen(0, gy * yScale)[1];
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(viz.width - 10, 360); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(60, 20); ctx.stroke();

                            // Tick labels x-axis
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 0; tx <= tMax; tx += 2) {
                                var sxt = viz.toScreen(tx, 0)[0];
                                ctx.fillText(tx, sxt, 365);
                            }

                            // Tick labels y-axis
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 0; ty <= 1.01; ty += 0.2) {
                                var syt = viz.toScreen(0, ty * yScale)[1];
                                ctx.fillText(ty.toFixed(1), 55, syt);
                            }

                            // Axis labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Time t', viz.width / 2 + 20, 382);

                            ctx.save();
                            ctx.translate(18, viz.height / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textBaseline = 'middle';
                            ctx.fillText('h(t)', 0, 0);
                            ctx.restore();

                            // Constant hazard (exponential, k=1)
                            viz.drawFunction(function(t) {
                                return lambdaVal * yScale;
                            }, 0, tMax, viz.colors.blue, 2, 100);

                            // Weibull hazard with user-selected k
                            viz.drawFunction(function(t) {
                                var h = weibullHazard(t, lambdaVal, kVal);
                                return Math.min(h, 1.0) * yScale;
                            }, 0.01, tMax, viz.colors.orange, 2.5, 300);

                            // Decreasing hazard (Weibull k=0.5)
                            viz.drawFunction(function(t) {
                                var h = weibullHazard(t, lambdaVal, 0.5);
                                return Math.min(h, 1.0) * yScale;
                            }, 0.05, tMax, viz.colors.green, 2, 300);

                            // Bathtub
                            if (showBathtub) {
                                viz.drawFunction(function(t) {
                                    var h = bathtubHazard(t);
                                    return Math.min(h, 1.0) * yScale;
                                }, 0.01, tMax, viz.colors.pink, 2.5, 300);
                            }

                            // Legend
                            var lx = viz.width - 185;
                            var ly = 30;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(lx, ly - 2, 18, 4);
                            ctx.fillText('Constant (k=1)', lx + 24, ly);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(lx, ly + 16, 18, 4);
                            ctx.fillText('Weibull (k=' + kVal.toFixed(1) + ')', lx + 24, ly + 18);

                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(lx, ly + 34, 18, 4);
                            ctx.fillText('Decreasing (k=0.5)', lx + 24, ly + 36);

                            if (showBathtub) {
                                ctx.fillStyle = viz.colors.pink;
                                ctx.fillRect(lx, ly + 52, 18, 4);
                                ctx.fillText('Bathtub curve', lx + 24, ly + 54);
                            }
                        }

                        draw();

                        VizEngine.createSlider(controls, '\u03bb (Weibull scale)', 0.1, 1.0, lambdaVal, 0.05, function(v) {
                            lambdaVal = v; draw();
                        });
                        VizEngine.createSlider(controls, 'k (Weibull shape)', 0.3, 4.0, kVal, 0.1, function(v) {
                            kVal = v; draw();
                        });
                        VizEngine.createButton(controls, 'Toggle Bathtub', function() {
                            showBathtub = !showBathtub; draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the exponential distribution is the <em>only</em> continuous distribution with a constant hazard function. That is, if \\(h(t) = \\lambda\\) for all \\(t \\geq 0\\), then \\(T \\sim \\text{Exp}(\\lambda)\\).',
                    hint: 'Use the relationship \\(S(t) = \\exp(-\\int_0^t h(u)\\,du)\\) and the fact that a distribution is uniquely determined by its survival function.',
                    solution: 'If \\(h(t) = \\lambda\\) for all \\(t \\geq 0\\), then \\(H(t) = \\int_0^t \\lambda\\,du = \\lambda t\\), so \\(S(t) = e^{-\\lambda t}\\). The density is \\(f(t) = h(t)S(t) = \\lambda e^{-\\lambda t}\\) for \\(t \\geq 0\\), which is the exponential distribution with rate \\(\\lambda\\). Since the survival function uniquely determines the distribution, the exponential is the only continuous distribution with constant hazard.'
                },
                {
                    question: 'Consider a device whose hazard function is \\(h(t) = 0.01t\\) for \\(t \\geq 0\\). (a) Find the cumulative hazard \\(H(t)\\). (b) Find the survival function \\(S(t)\\). (c) What is the probability the device survives 10 time units? (d) Find the median lifetime of the device.',
                    hint: 'Integrate the hazard to get cumulative hazard. Then use \\(S(t) = e^{-H(t)}\\).',
                    solution: '(a) \\(H(t) = \\int_0^t 0.01u\\,du = 0.005t^2\\). (b) \\(S(t) = e^{-0.005t^2}\\). This is actually the survival function of a Weibull distribution with \\(k=2\\) and \\(\\lambda = \\sqrt{0.005} = 1/\\sqrt{200}\\). (c) \\(S(10) = e^{-0.005 \\times 100} = e^{-0.5} \\approx 0.6065\\). The device has about a 60.7% chance of surviving 10 time units. (d) Solve \\(e^{-0.005t^2} = 0.5\\): \\(0.005t^2 = \\ln 2\\), so \\(t_{0.5} = \\sqrt{\\ln 2 / 0.005} = \\sqrt{200 \\ln 2} \\approx 11.77\\) time units.'
                }
            ]
        },

        // ============================================================
        // Section 4: The Kaplan-Meier Estimator
        // ============================================================
        {
            id: 'ch13-sec04',
            title: 'The Kaplan-Meier Estimator',
            content: `
                <h2>The Kaplan-Meier Estimator</h2>

                <div class="env-block intuition">
                    <div class="env-title">Motivation</div>
                    <div class="env-body">
                        <p>Given right-censored data, how do we estimate the survival function
                        \\(S(t)\\) without assuming any parametric form? The key idea is to break
                        the survival probability into a product of conditional probabilities of
                        surviving each observed event time, given survival up to that point.
                        Censored observations contribute by being "at risk" before they are censored,
                        even though they do not contribute event information.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.7 (Kaplan-Meier Estimator)</div>
                    <div class="env-body">
                        <p>Let \\(t_1 < t_2 < \\cdots < t_K\\) be the distinct ordered event times.
                        At each event time \\(t_j\\), define:</p>
                        <ul>
                            <li>\\(d_j\\) = number of events at \\(t_j\\),</li>
                            <li>\\(n_j\\) = number of subjects at risk just before \\(t_j\\)
                            (alive and uncensored).</li>
                        </ul>
                        <p>The <strong>Kaplan-Meier (product-limit) estimator</strong> is:</p>
                        \\[
                            \\hat{S}_{\\text{KM}}(t) = \\prod_{j:\\,t_j \\leq t} \\left(1 - \\frac{d_j}{n_j}\\right).
                        \\]
                        <p>For \\(t < t_1\\), we set \\(\\hat{S}_{\\text{KM}}(t) = 1\\). The estimator
                        is a right-continuous step function that drops at each observed event
                        time.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 13.2 (Consistency of the Kaplan-Meier Estimator)</div>
                    <div class="env-body">
                        <p>Under independent right censoring, the Kaplan-Meier estimator is a
                        consistent estimator of \\(S(t)\\). That is, as \\(n \\to \\infty\\),
                        \\(\\hat{S}_{\\text{KM}}(t) \\xrightarrow{p} S(t)\\) for each \\(t\\) in
                        the support of the distribution.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 13.4 (Computing the Kaplan-Meier Estimate)</div>
                    <div class="env-body">
                        <p>Using the data from Example 13.1 (patients A-F):</p>
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="padding:4px 8px;">\\(t_j\\)</th>
                                <th style="padding:4px 8px;text-align:center;">\\(n_j\\)</th>
                                <th style="padding:4px 8px;text-align:center;">\\(d_j\\)</th>
                                <th style="padding:4px 8px;text-align:center;">\\(1 - d_j/n_j\\)</th>
                                <th style="padding:4px 8px;text-align:center;">\\(\\hat{S}(t_j)\\)</th>
                            </tr>
                            <tr>
                                <td style="padding:4px 8px;">5</td>
                                <td style="padding:4px 8px;text-align:center;">6</td>
                                <td style="padding:4px 8px;text-align:center;">1</td>
                                <td style="padding:4px 8px;text-align:center;">5/6</td>
                                <td style="padding:4px 8px;text-align:center;">5/6 = 0.833</td>
                            </tr>
                            <tr>
                                <td style="padding:4px 8px;">12</td>
                                <td style="padding:4px 8px;text-align:center;">4</td>
                                <td style="padding:4px 8px;text-align:center;">1</td>
                                <td style="padding:4px 8px;text-align:center;">3/4</td>
                                <td style="padding:4px 8px;text-align:center;">0.833 &times; 3/4 = 0.625</td>
                            </tr>
                            <tr>
                                <td style="padding:4px 8px;">15</td>
                                <td style="padding:4px 8px;text-align:center;">3</td>
                                <td style="padding:4px 8px;text-align:center;">1</td>
                                <td style="padding:4px 8px;text-align:center;">2/3</td>
                                <td style="padding:4px 8px;text-align:center;">0.625 &times; 2/3 = 0.417</td>
                            </tr>
                        </table>
                        <p>Note: Patient B was censored at \\(t = 8\\), so the risk set at
                        \\(t = 12\\) is 4 (not 5). The KM estimator accounts for this by
                        reducing \\(n_j\\) accordingly. The step function remains at 0.417
                        for \\(t \\geq 15\\), since the last two observations are censored
                        and no further events are observed.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Properties of the KM Estimator)</div>
                    <div class="env-body">
                        <ul>
                            <li>When there is no censoring, the KM estimator reduces to the
                            empirical survival function \\(\\hat{S}(t) = \\frac{1}{n}\\sum_{i=1}^n \\mathbf{1}(T_i > t)\\).</li>
                            <li>The KM estimator is the NPMLE (nonparametric maximum likelihood
                            estimator) of the survival function under right censoring.</li>
                            <li>If the largest observed time is censored, the KM estimator does not
                            reach zero. The tail behavior is undefined beyond the last event time.</li>
                        </ul>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch13-kaplan-meier"></div>
            `,
            visualizations: [
                {
                    id: 'ch13-kaplan-meier',
                    title: 'Interactive Kaplan-Meier Curve',
                    description: 'Build a Kaplan-Meier survival curve from sample data. Add or remove censored/event observations to see how the curve and confidence bands change. Censored observations are marked with tick marks on the curve.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420, scale: 1,
                            originX: 70, originY: 380
                        });

                        // Initial data: {time, event: 1=event, 0=censored}
                        var data = [
                            {time: 2, event: 1},
                            {time: 4, event: 0},
                            {time: 6, event: 1},
                            {time: 8, event: 1},
                            {time: 10, event: 0},
                            {time: 11, event: 1},
                            {time: 14, event: 1},
                            {time: 16, event: 0},
                            {time: 18, event: 1},
                            {time: 20, event: 0},
                            {time: 22, event: 1},
                            {time: 25, event: 0}
                        ];

                        var showCI = true;

                        function computeKM(dataset) {
                            var sorted = dataset.slice().sort(function(a, b) { return a.time - b.time; });
                            var n = sorted.length;
                            var nAtRisk = n;
                            var steps = [];
                            var survPrev = 1.0;
                            var greenwood = 0;

                            var i = 0;
                            while (i < sorted.length) {
                                var t = sorted[i].time;
                                var dj = 0;
                                var cj = 0;
                                // Count events and censored at this time
                                while (i < sorted.length && sorted[i].time === t) {
                                    if (sorted[i].event === 1) dj++;
                                    else cj++;
                                    i++;
                                }
                                if (dj > 0) {
                                    var ratio = dj / nAtRisk;
                                    var survNew = survPrev * (1 - ratio);
                                    if (nAtRisk > dj) {
                                        greenwood += dj / (nAtRisk * (nAtRisk - dj));
                                    }
                                    var se = survNew * Math.sqrt(greenwood);
                                    steps.push({
                                        time: t,
                                        surv: survNew,
                                        nAtRisk: nAtRisk,
                                        events: dj,
                                        se: se
                                    });
                                    survPrev = survNew;
                                }
                                nAtRisk -= (dj + cj);
                            }
                            return steps;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var plotLeft = 70;
                            var plotRight = viz.width - 20;
                            var plotTop = 30;
                            var plotBottom = 380;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;
                            var tMax = 30;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= tMax; gx += 5) {
                                var sx = plotLeft + (gx / tMax) * plotW;
                                ctx.beginPath(); ctx.moveTo(sx, plotTop); ctx.lineTo(sx, plotBottom); ctx.stroke();
                            }
                            for (var gy = 0; gy <= 1.01; gy += 0.2) {
                                var sy = plotBottom - gy * plotH;
                                ctx.beginPath(); ctx.moveTo(plotLeft, sy); ctx.lineTo(plotRight, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 0; tx <= tMax; tx += 5) {
                                var sxt = plotLeft + (tx / tMax) * plotW;
                                ctx.fillText(tx, sxt, plotBottom + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 0; ty <= 1.01; ty += 0.2) {
                                var syt = plotBottom - ty * plotH;
                                ctx.fillText(ty.toFixed(1), plotLeft - 6, syt);
                            }

                            // Axis labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Time', (plotLeft + plotRight) / 2, plotBottom + 25);
                            ctx.save();
                            ctx.translate(16, (plotTop + plotBottom) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('S(t)', 0, 0);
                            ctx.restore();

                            // Compute KM
                            var steps = computeKM(data);

                            // Helper to convert to pixel
                            function toPixel(t, s) {
                                return [plotLeft + (t / tMax) * plotW, plotBottom - s * plotH];
                            }

                            // Draw confidence bands
                            if (showCI && steps.length > 0) {
                                ctx.fillStyle = viz.colors.blue + '20';
                                ctx.beginPath();
                                // Upper band forward
                                var prevSurv = 1.0;
                                var p = toPixel(0, 1);
                                ctx.moveTo(p[0], p[1]);
                                for (var si = 0; si < steps.length; si++) {
                                    var upper = Math.min(1, steps[si].surv + 1.96 * steps[si].se);
                                    var prevUpper = si === 0 ? 1 : Math.min(1, steps[si - 1].surv + 1.96 * steps[si - 1].se);
                                    var pPrev = toPixel(steps[si].time, si === 0 ? 1 : prevUpper);
                                    var pStep = toPixel(steps[si].time, upper);
                                    ctx.lineTo(pPrev[0], pPrev[1]);
                                    ctx.lineTo(pStep[0], pStep[1]);
                                }
                                var lastUpper = Math.min(1, steps[steps.length - 1].surv + 1.96 * steps[steps.length - 1].se);
                                var pEnd = toPixel(tMax, lastUpper);
                                ctx.lineTo(pEnd[0], pEnd[1]);
                                // Lower band backward
                                var lastLower = Math.max(0, steps[steps.length - 1].surv - 1.96 * steps[steps.length - 1].se);
                                var pEndLow = toPixel(tMax, lastLower);
                                ctx.lineTo(pEndLow[0], pEndLow[1]);
                                for (var si2 = steps.length - 1; si2 >= 0; si2--) {
                                    var lower = Math.max(0, steps[si2].surv - 1.96 * steps[si2].se);
                                    var pLow = toPixel(steps[si2].time, lower);
                                    ctx.lineTo(pLow[0], pLow[1]);
                                    var prevLower2 = si2 === 0 ? 1 : Math.max(0, steps[si2 - 1].surv - 1.96 * steps[si2 - 1].se);
                                    var pPrevLow = toPixel(steps[si2].time, si2 === 0 ? 1 : prevLower2);
                                    ctx.lineTo(pPrevLow[0], pPrevLow[1]);
                                }
                                var pStart = toPixel(0, 1);
                                ctx.lineTo(pStart[0], pStart[1]);
                                ctx.closePath();
                                ctx.fill();
                            }

                            // Draw KM step function
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var startP = toPixel(0, 1);
                            ctx.moveTo(startP[0], startP[1]);

                            var currentSurv = 1.0;
                            for (var si3 = 0; si3 < steps.length; si3++) {
                                // Horizontal line from previous level to this event time
                                var pHoriz = toPixel(steps[si3].time, currentSurv);
                                ctx.lineTo(pHoriz[0], pHoriz[1]);
                                // Vertical drop
                                var pDrop = toPixel(steps[si3].time, steps[si3].surv);
                                ctx.lineTo(pDrop[0], pDrop[1]);
                                currentSurv = steps[si3].surv;
                            }
                            // Extend to tMax
                            var pFinal = toPixel(tMax, currentSurv);
                            ctx.lineTo(pFinal[0], pFinal[1]);
                            ctx.stroke();

                            // Draw event points
                            for (var si4 = 0; si4 < steps.length; si4++) {
                                var pp = toPixel(steps[si4].time, steps[si4].surv);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.arc(pp[0], pp[1], 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Draw censored tick marks on the curve
                            var sorted = data.slice().sort(function(a, b) { return a.time - b.time; });
                            for (var ci = 0; ci < sorted.length; ci++) {
                                if (sorted[ci].event === 0) {
                                    // Find survival value at censored time
                                    var survAtCensor = 1.0;
                                    for (var sk = 0; sk < steps.length; sk++) {
                                        if (steps[sk].time <= sorted[ci].time) {
                                            survAtCensor = steps[sk].surv;
                                        }
                                    }
                                    var pc = toPixel(sorted[ci].time, survAtCensor);
                                    ctx.strokeStyle = viz.colors.orange;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.moveTo(pc[0], pc[1] - 8);
                                    ctx.lineTo(pc[0], pc[1] + 8);
                                    ctx.stroke();
                                }
                            }

                            // Legend
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(plotRight - 150, plotTop + 8, 16, 4);
                            ctx.fillText('KM estimate', plotRight - 130, plotTop + 10);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(plotRight - 150, plotTop + 22);
                            ctx.lineTo(plotRight - 134, plotTop + 38);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Censored', plotRight - 130, plotTop + 30);

                            if (showCI) {
                                ctx.fillStyle = viz.colors.blue + '40';
                                ctx.fillRect(plotRight - 150, plotTop + 44, 16, 10);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('95% CI', plotRight - 130, plotTop + 50);
                            }

                            // Info
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var nEvents = data.filter(function(d) { return d.event === 1; }).length;
                            var nCensored = data.length - nEvents;
                            ctx.fillText('n=' + data.length + ', events=' + nEvents + ', censored=' + nCensored, plotLeft + 5, plotTop + 10);
                        }

                        draw();

                        VizEngine.createButton(controls, 'Add Event', function() {
                            var t = Math.floor(Math.random() * 25) + 1;
                            data.push({time: t, event: 1});
                            draw();
                        });
                        VizEngine.createButton(controls, 'Add Censored', function() {
                            var t = Math.floor(Math.random() * 25) + 1;
                            data.push({time: t, event: 0});
                            draw();
                        });
                        VizEngine.createButton(controls, 'Remove Last', function() {
                            if (data.length > 2) {
                                data.pop();
                                draw();
                            }
                        });
                        VizEngine.createButton(controls, 'Toggle 95% CI', function() {
                            showCI = !showCI;
                            draw();
                        });
                        VizEngine.createButton(controls, 'Reset Data', function() {
                            data = [
                                {time: 2, event: 1}, {time: 4, event: 0},
                                {time: 6, event: 1}, {time: 8, event: 1},
                                {time: 10, event: 0}, {time: 11, event: 1},
                                {time: 14, event: 1}, {time: 16, event: 0},
                                {time: 18, event: 1}, {time: 20, event: 0},
                                {time: 22, event: 1}, {time: 25, event: 0}
                            ];
                            draw();
                        });
                        VizEngine.createButton(controls, 'Large Sample (n=50)', function() {
                            data = [];
                            for (var i = 0; i < 50; i++) {
                                var t = -Math.log(1 - Math.random()) / 0.08;
                                t = Math.round(t * 10) / 10;
                                if (t > 30) t = 30;
                                var censored = Math.random() < 0.3;
                                if (censored) {
                                    var cTime = Math.random() * 25;
                                    if (cTime < t) {
                                        data.push({time: Math.round(cTime * 10) / 10, event: 0});
                                    } else {
                                        data.push({time: t, event: 1});
                                    }
                                } else {
                                    data.push({time: t, event: 1});
                                }
                            }
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the following survival data (+ indicates censoring): 3, 5+, 7, 9, 10+, 12, 15+, 18. Compute the Kaplan-Meier estimate \\(\\hat{S}(t)\\) at each event time, showing the full calculation table.',
                    hint: 'List the distinct event times, compute the risk set size at each (subtracting censored subjects who left before that time), and apply the product-limit formula.',
                    solution: 'The distinct event times are 3, 7, 9, 12, 18. The calculation table is:<br><br>At \\(t=3\\): \\(n_1 = 8\\), \\(d_1 = 1\\), \\(\\hat{S}(3) = 7/8 = 0.875\\).<br>At \\(t=7\\): \\(n_2 = 6\\) (after removing 5+), \\(d_2 = 1\\), \\(\\hat{S}(7) = 0.875 \\times 5/6 = 0.729\\).<br>At \\(t=9\\): \\(n_3 = 5\\), \\(d_3 = 1\\), \\(\\hat{S}(9) = 0.729 \\times 4/5 = 0.583\\).<br>At \\(t=12\\): \\(n_4 = 3\\) (after removing 10+), \\(d_4 = 1\\), \\(\\hat{S}(12) = 0.583 \\times 2/3 = 0.389\\).<br>At \\(t=18\\): \\(n_5 = 1\\) (after removing 15+), \\(d_5 = 1\\), \\(\\hat{S}(18) = 0.389 \\times 0/1 = 0\\).'
                },
                {
                    question: 'Show that when there is no censoring (all \\(\\delta_i = 1\\)), the Kaplan-Meier estimator reduces to the empirical survival function \\(\\hat{S}(t) = \\frac{1}{n}\\sum_{i=1}^n \\mathbf{1}(T_i > t)\\).',
                    hint: 'With no censoring, \\(d_j = 1\\) at each distinct event time and \\(n_j = n - j + 1\\). Write out the product and telescope.',
                    solution: 'With no censoring and assuming distinct event times \\(t_{(1)} < t_{(2)} < \\cdots < t_{(n)}\\), we have \\(n_j = n - j + 1\\) and \\(d_j = 1\\) for each \\(j\\). The KM estimator at \\(t_{(k)}\\) is: \\[\\hat{S}(t_{(k)}) = \\prod_{j=1}^k \\frac{n_j - 1}{n_j} = \\prod_{j=1}^k \\frac{n - j}{n - j + 1} = \\frac{n-1}{n} \\cdot \\frac{n-2}{n-1} \\cdots \\frac{n-k}{n-k+1} = \\frac{n - k}{n}.\\] This is exactly the proportion of observations exceeding \\(t_{(k)}\\), which is the empirical survival function.'
                },
                {
                    question: 'A dataset has 20 subjects. The largest observed time is \\(T_{(20)} = 45\\) months, and this subject was censored. Explain why the Kaplan-Meier estimate \\(\\hat{S}(45)\\) does not equal zero. What are the implications for estimating the mean survival time \\(\\int_0^\\infty \\hat{S}(t)\\,dt\\)?',
                    hint: 'The KM estimator only drops at event times. If the last observation is censored, the final step height is positive.',
                    solution: 'The KM estimator drops only at observed <em>event</em> times. Since the largest observed time (45 months) is censored, no drop occurs at \\(t = 45\\). The KM estimate therefore remains at its last computed level for all \\(t > t_{\\text{last event}}\\), and \\(\\hat{S}(45) > 0\\). As a consequence, \\(\\hat{S}(t)\\) never reaches zero, so \\(\\int_0^\\infty \\hat{S}(t)\\,dt = \\infty\\). This means the mean survival time cannot be estimated directly. One common remedy is to use the <strong>restricted mean survival time</strong> (RMST), \\(\\hat{\\mu}(\\tau) = \\int_0^\\tau \\hat{S}(t)\\,dt\\), where \\(\\tau\\) is a pre-specified time horizon (e.g., \\(\\tau = 45\\)).'
                }
            ]
        },

        // ============================================================
        // Section 5: The Nelson-Aalen Estimator
        // ============================================================
        {
            id: 'ch13-sec05',
            title: 'The Nelson-Aalen Estimator',
            content: `
                <h2>The Nelson-Aalen Estimator</h2>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.8 (Nelson-Aalen Estimator)</div>
                    <div class="env-body">
                        <p>An alternative nonparametric estimator targets the cumulative hazard
                        function \\(H(t) = -\\ln S(t)\\). The <strong>Nelson-Aalen estimator</strong>
                        is:</p>
                        \\[
                            \\hat{H}_{\\text{NA}}(t) = \\sum_{j:\\,t_j \\leq t} \\frac{d_j}{n_j},
                        \\]
                        <p>where \\(d_j\\) and \\(n_j\\) are defined as for the Kaplan-Meier
                        estimator. A corresponding survival function estimator is:</p>
                        \\[
                            \\tilde{S}(t) = \\exp\\!\\left(-\\hat{H}_{\\text{NA}}(t)\\right).
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 13.3 (Relationship Between KM and Nelson-Aalen)</div>
                    <div class="env-body">
                        <p>The Kaplan-Meier and Nelson-Aalen estimators are asymptotically
                        equivalent. For finite samples, the Nelson-Aalen survival estimate
                        \\(\\tilde{S}(t) = e^{-\\hat{H}_{\\text{NA}}(t)}\\) is slightly larger
                        than \\(\\hat{S}_{\\text{KM}}(t)\\), since:</p>
                        \\[
                            \\ln\\!\\left(1 - \\frac{d_j}{n_j}\\right) \\leq -\\frac{d_j}{n_j},
                        \\]
                        <p>with equality when \\(d_j/n_j \\to 0\\). The difference vanishes as the
                        sample size grows.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Taking logarithms of the KM estimator:</p>
                        \\[
                            \\ln \\hat{S}_{\\text{KM}}(t) = \\sum_{j:\\,t_j \\leq t} \\ln\\!\\left(1 - \\frac{d_j}{n_j}\\right).
                        \\]
                        <p>The inequality \\(\\ln(1 - x) \\leq -x\\) for \\(x \\in [0, 1)\\) gives:</p>
                        \\[
                            \\ln \\hat{S}_{\\text{KM}}(t) \\leq -\\sum_{j:\\,t_j \\leq t} \\frac{d_j}{n_j} = -\\hat{H}_{\\text{NA}}(t),
                        \\]
                        <p>so \\(\\hat{S}_{\\text{KM}}(t) \\leq e^{-\\hat{H}_{\\text{NA}}(t)} = \\tilde{S}(t)\\). As \\(n \\to \\infty\\), the ratios \\(d_j/n_j \\to 0\\) at each \\(t_j\\), so the two estimators coincide asymptotically.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 13.5 (Nelson-Aalen for the Clinical Trial Data)</div>
                    <div class="env-body">
                        <p>Using the data from Example 13.1:</p>
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="padding:4px 8px;">\\(t_j\\)</th>
                                <th style="padding:4px 8px;text-align:center;">\\(d_j/n_j\\)</th>
                                <th style="padding:4px 8px;text-align:center;">\\(\\hat{H}(t_j)\\)</th>
                                <th style="padding:4px 8px;text-align:center;">\\(\\tilde{S}(t_j) = e^{-\\hat{H}}\\)</th>
                                <th style="padding:4px 8px;text-align:center;">\\(\\hat{S}_{\\text{KM}}(t_j)\\)</th>
                            </tr>
                            <tr>
                                <td style="padding:4px 8px;">5</td>
                                <td style="padding:4px 8px;text-align:center;">1/6 = 0.167</td>
                                <td style="padding:4px 8px;text-align:center;">0.167</td>
                                <td style="padding:4px 8px;text-align:center;">0.846</td>
                                <td style="padding:4px 8px;text-align:center;">0.833</td>
                            </tr>
                            <tr>
                                <td style="padding:4px 8px;">12</td>
                                <td style="padding:4px 8px;text-align:center;">1/4 = 0.250</td>
                                <td style="padding:4px 8px;text-align:center;">0.417</td>
                                <td style="padding:4px 8px;text-align:center;">0.659</td>
                                <td style="padding:4px 8px;text-align:center;">0.625</td>
                            </tr>
                            <tr>
                                <td style="padding:4px 8px;">15</td>
                                <td style="padding:4px 8px;text-align:center;">1/3 = 0.333</td>
                                <td style="padding:4px 8px;text-align:center;">0.750</td>
                                <td style="padding:4px 8px;text-align:center;">0.472</td>
                                <td style="padding:4px 8px;text-align:center;">0.417</td>
                            </tr>
                        </table>
                        <p>As expected, the Nelson-Aalen-based survival estimate is slightly
                        higher than the KM estimate at each event time.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Variance of the Nelson-Aalen Estimator)</div>
                    <div class="env-body">
                        <p>The variance of the Nelson-Aalen estimator is estimated by:</p>
                        \\[
                            \\widehat{\\text{Var}}\\!\\left(\\hat{H}(t)\\right) = \\sum_{j:\\,t_j \\leq t} \\frac{d_j}{n_j^2}.
                        \\]
                        <p>This follows from the fact that at each event time, the increment
                        \\(d_j/n_j\\) has approximate variance \\(d_j/n_j^2\\) (treating \\(d_j\\)
                        as approximately binomial with parameters \\(n_j\\) and
                        \\(h(t_j)\\Delta t\\)). The Nelson-Aalen variance estimator is generally
                        preferred for constructing confidence intervals, even for the KM
                        estimator, since it has better small-sample properties.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">When to Use Nelson-Aalen vs. Kaplan-Meier</div>
                    <div class="env-body">
                        <p>In practice, the choice rarely matters for large samples. The
                        Nelson-Aalen estimator is preferred when:</p>
                        <ul>
                            <li>You want to estimate the cumulative hazard directly (useful for
                            model checking and graphical diagnostics).</li>
                            <li>You need better small-sample variance estimation.</li>
                            <li>You are working with counting process theory, where the Nelson-Aalen
                            estimator arises naturally as a martingale-based estimator.</li>
                        </ul>
                        <p>The KM estimator is preferred when the primary interest is in the
                        survival probability itself, as it is the NPMLE and always lies in
                        \\([0, 1]\\).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'For the data 1, 2+, 3, 4, 5+, 7, 9+ (where + indicates censoring), compute the Nelson-Aalen estimate \\(\\hat{H}(t)\\) and the corresponding survival estimate \\(\\tilde{S}(t) = e^{-\\hat{H}(t)}\\) at each event time. Compare with the Kaplan-Meier estimate.',
                    hint: 'List the event times (1, 3, 4, 7), compute the risk set sizes at each, and sum the increments \\(d_j/n_j\\) cumulatively.',
                    solution: 'The event times are 1, 3, 4, 7. At \\(t = 1\\): \\(n_1 = 7, d_1 = 1\\), increment = 1/7 = 0.143, \\(\\hat{H}(1) = 0.143\\), \\(\\tilde{S}(1) = e^{-0.143} = 0.867\\), \\(\\hat{S}_{KM}(1) = 6/7 = 0.857\\). At \\(t = 3\\): \\(n_2 = 5\\) (removed 2+), \\(d_2 = 1\\), \\(\\hat{H}(3) = 0.143 + 0.200 = 0.343\\), \\(\\tilde{S}(3) = 0.710\\), \\(\\hat{S}_{KM}(3) = 0.857 \\times 4/5 = 0.686\\). At \\(t = 4\\): \\(n_3 = 4\\), \\(d_3 = 1\\), \\(\\hat{H}(4) = 0.343 + 0.250 = 0.593\\), \\(\\tilde{S}(4) = 0.553\\), \\(\\hat{S}_{KM}(4) = 0.686 \\times 3/4 = 0.514\\). At \\(t = 7\\): \\(n_4 = 2\\) (removed 5+), \\(d_4 = 1\\), \\(\\hat{H}(7) = 0.593 + 0.500 = 1.093\\), \\(\\tilde{S}(7) = 0.335\\), \\(\\hat{S}_{KM}(7) = 0.514 \\times 1/2 = 0.257\\). As expected, \\(\\tilde{S}(t) > \\hat{S}_{KM}(t)\\) at each event time.'
                },
                {
                    question: 'Prove that the Nelson-Aalen variance estimator \\(\\widehat{\\text{Var}}(\\hat{H}(t)) = \\sum_{j:t_j \\leq t} d_j / n_j^2\\) is a consistent estimator of the true variance of \\(\\hat{H}(t)\\) under the independent censoring model. You may use the fact that the increments \\(d_j / n_j\\) are approximately independent across event times.',
                    hint: 'The variance of a sum of approximately independent terms is the sum of variances. Approximate the variance of each increment \\(d_j / n_j\\) by treating \\(d_j\\) as binomial.',
                    solution: 'Under the independent censoring model, the increments \\(\\Delta \\hat{H}_j = d_j / n_j\\) at distinct event times are approximately independent. At each event time \\(t_j\\), conditionally on \\(n_j\\), the number of events \\(d_j\\) is approximately \\(\\text{Binomial}(n_j, h_j \\Delta t_j)\\) for small intervals. Since \\(E[d_j/n_j] \\approx h_j \\Delta t_j\\) and \\(\\text{Var}(d_j/n_j) = \\text{Var}(d_j)/n_j^2\\), and \\(\\text{Var}(d_j) \\approx n_j h_j \\Delta t_j (1 - h_j \\Delta t_j) \\approx d_j(1 - d_j/n_j)\\), for large \\(n_j\\) this simplifies to approximately \\(d_j / n_j^2\\). By the approximate independence of increments, \\(\\text{Var}(\\hat{H}(t)) \\approx \\sum_{j:t_j \\leq t} d_j / n_j^2\\). This estimator is consistent because each term converges to the true local variance contribution as \\(n \\to \\infty\\).'
                }
            ]
        },

        // ============================================================
        // Section 6: Confidence Intervals and Greenwood's Formula
        // ============================================================
        {
            id: 'ch13-sec06',
            title: 'Confidence Intervals and Greenwood\'s Formula',
            content: `
                <h2>Confidence Intervals and Greenwood's Formula</h2>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 13.4 (Greenwood's Formula)</div>
                    <div class="env-body">
                        <p>The variance of the Kaplan-Meier estimator is estimated by
                        <strong>Greenwood's formula</strong>:</p>
                        \\[
                            \\widehat{\\text{Var}}\\!\\left(\\hat{S}_{\\text{KM}}(t)\\right) = \\left[\\hat{S}_{\\text{KM}}(t)\\right]^2 \\sum_{j:\\,t_j \\leq t} \\frac{d_j}{n_j(n_j - d_j)}.
                        \\]
                        <p>This is derived using the delta method applied to the product-limit
                        formula.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Sketch)</div>
                    <div class="env-body">
                        <p>Write \\(\\hat{S}(t) = \\prod_{j} (1 - \\hat{q}_j)\\) where
                        \\(\\hat{q}_j = d_j/n_j\\). Taking logarithms:</p>
                        \\[
                            \\ln \\hat{S}(t) = \\sum_j \\ln(1 - \\hat{q}_j).
                        \\]
                        <p>Since the increments at different event times are approximately
                        independent, by the delta method:</p>
                        \\[
                            \\text{Var}(\\ln \\hat{S}(t)) \\approx \\sum_j \\frac{\\text{Var}(\\hat{q}_j)}{(1 - q_j)^2}.
                        \\]
                        <p>With \\(d_j \\sim \\text{Binomial}(n_j, q_j)\\), we have
                        \\(\\text{Var}(\\hat{q}_j) = q_j(1-q_j)/n_j\\), so:</p>
                        \\[
                            \\text{Var}(\\ln \\hat{S}(t)) \\approx \\sum_j \\frac{q_j}{n_j(1 - q_j)}.
                        \\]
                        <p>Applying the delta method once more to go from \\(\\ln \\hat{S}\\) to
                        \\(\\hat{S}\\):</p>
                        \\[
                            \\text{Var}(\\hat{S}(t)) \\approx [\\hat{S}(t)]^2 \\sum_j \\frac{\\hat{q}_j}{n_j(1 - \\hat{q}_j)} = [\\hat{S}(t)]^2 \\sum_j \\frac{d_j}{n_j(n_j - d_j)}.
                        \\]
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.9 (Pointwise Confidence Intervals for \\(S(t)\\))</div>
                    <div class="env-body">
                        <p><strong>Linear (plain) CI:</strong></p>
                        \\[
                            \\hat{S}(t) \\pm z_{\\alpha/2} \\cdot \\text{se}(\\hat{S}(t)),
                        \\]
                        <p>where \\(\\text{se}(\\hat{S}(t)) = \\sqrt{\\widehat{\\text{Var}}(\\hat{S}(t))}\\) from Greenwood's formula. This can produce values outside \\([0, 1]\\).</p>

                        <p><strong>Log-transformed CI (preferred):</strong> Apply the delta
                        method to \\(\\ln(-\\ln \\hat{S}(t))\\) to obtain:</p>
                        \\[
                            \\hat{S}(t)^{\\exp(\\pm z_{\\alpha/2} \\cdot \\hat{\\sigma}(t))},
                        \\]
                        <p>where \\(\\hat{\\sigma}(t) = \\frac{1}{|\\ln \\hat{S}(t)|}\\sqrt{\\sum_j \\frac{d_j}{n_j(n_j - d_j)}}\\). This transformation guarantees that the confidence interval stays within \\([0, 1]\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 13.6 (Computing a Greenwood CI)</div>
                    <div class="env-body">
                        <p>From Example 13.4, at \\(t = 12\\) we have \\(\\hat{S}(12) = 0.625\\),
                        with the Greenwood sum:</p>
                        \\[
                            \\sum_j \\frac{d_j}{n_j(n_j - d_j)} = \\frac{1}{6 \\cdot 5} + \\frac{1}{4 \\cdot 3} = \\frac{1}{30} + \\frac{1}{12} = 0.0333 + 0.0833 = 0.1167.
                        \\]
                        <p>So \\(\\widehat{\\text{Var}}(\\hat{S}(12)) = 0.625^2 \\times 0.1167 = 0.04557\\), and \\(\\text{se} = 0.2135\\).</p>
                        <p>The linear 95% CI is \\(0.625 \\pm 1.96 \\times 0.2135 = (0.207, 1.043)\\).</p>
                        <p>The upper bound exceeds 1, illustrating why the log-transform CI is
                        preferred in practice.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Simultaneous Confidence Bands)</div>
                    <div class="env-body">
                        <p>The pointwise CIs above apply at a single time point. For a
                        <strong>simultaneous confidence band</strong> (valid for all \\(t\\) in
                        an interval), one needs wider bands. The Hall-Wellner and equal precision
                        (EP) bands are commonly used. These are based on transformations of the
                        Brownian bridge process and are available in standard software packages
                        (e.g., <code>survfit</code> in R).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Using the data from Example 13.4 (the clinical trial), compute the Greenwood standard error and a 95% pointwise CI for \\(\\hat{S}(15)\\) using both the linear and log-transformed methods. Compare the two intervals.',
                    hint: 'At \\(t = 15\\), add the third term to the Greenwood sum: \\(d_3/(n_3(n_3 - d_3)) = 1/(3 \\times 2)\\). For the log-transform, compute \\(\\hat{\\sigma}(15)\\) and exponentiate.',
                    solution: 'At \\(t = 15\\): \\(\\hat{S}(15) = 5/6 \\times 3/4 \\times 2/3 = 5/12 \\approx 0.417\\). The Greenwood sum is \\(\\frac{1}{30} + \\frac{1}{12} + \\frac{1}{6} = 0.0333 + 0.0833 + 0.1667 = 0.2833\\). So \\(\\widehat{\\text{Var}} = 0.417^2 \\times 0.2833 = 0.04923\\), \\(\\text{se} = 0.2219\\).<br><br><strong>Linear CI:</strong> \\(0.417 \\pm 1.96 \\times 0.2219 = (-0.018, 0.852)\\). The lower bound is negative, which is impossible for a probability.<br><br><strong>Log-transformed CI:</strong> \\(\\hat{\\sigma}(15) = \\frac{\\sqrt{0.2833}}{|\\ln(0.417)|} = \\frac{0.5323}{0.8745} = 0.6087\\). The CI is \\(0.417^{\\exp(\\pm 1.96 \\times 0.6087)}\\). Computing: \\(\\exp(1.193) = 3.297\\) and \\(\\exp(-1.193) = 0.304\\). Lower = \\(0.417^{3.297} = 0.060\\), Upper = \\(0.417^{0.304} = 0.785\\). The log-transformed CI is \\((0.060, 0.785)\\), which stays within \\([0,1]\\).'
                },
                {
                    question: 'Explain why Greenwood\'s formula involves the term \\(d_j / (n_j(n_j - d_j))\\) rather than the simpler \\(d_j / n_j^2\\) (which is the variance estimator for the Nelson-Aalen estimator). What is the conceptual difference?',
                    hint: 'Consider the variance of \\(\\hat{q}_j = d_j / n_j\\) versus the variance of the increment \\(d_j/n_j\\) when viewed as an estimator of \\(h(t_j)\\Delta t\\).',
                    solution: 'The difference arises from what each estimator targets. The Nelson-Aalen increment \\(d_j/n_j\\) estimates the cumulative hazard increment \\(\\Delta H_j\\), and its variance is approximately \\(d_j/n_j^2\\). In contrast, the KM estimator uses the conditional probability of an event \\(\\hat{q}_j = d_j/n_j\\), and the delta method applied to \\(\\ln(1 - \\hat{q}_j)\\) yields a variance contribution of \\(\\text{Var}(\\hat{q}_j)/(1 - q_j)^2 = q_j(1-q_j)/(n_j(1-q_j)^2) = q_j/(n_j(1-q_j))\\). Plugging in \\(\\hat{q}_j = d_j/n_j\\) gives \\(d_j/(n_j(n_j - d_j))\\). The \\((n_j - d_j)\\) in the denominator (rather than \\(n_j\\)) accounts for the fact that Greenwood operates on the conditional survival probability, not the hazard increment. When \\(d_j\\) is small relative to \\(n_j\\), the two expressions are very close: \\(n_j(n_j - d_j) \\approx n_j^2\\).'
                }
            ]
        },

        // ============================================================
        // Section 7: Truncation and Left Censoring
        // ============================================================
        {
            id: 'ch13-sec07',
            title: 'Truncation and Left Censoring',
            content: `
                <h2>Truncation and Left Censoring</h2>

                <div class="env-block intuition">
                    <div class="env-title">Censoring vs. Truncation</div>
                    <div class="env-body">
                        <p>While <em>censoring</em> means we know a subject exists but do not
                        observe the exact event time, <em>truncation</em> means we do not even
                        know the subject exists unless certain conditions are met. Truncation
                        affects which subjects enter the sample, while censoring affects what
                        we observe for subjects already in the sample. Conflating the two leads
                        to incorrect analyses.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.10 (Left Truncation)</div>
                    <div class="env-body">
                        <p>A subject with event time \\(T^*\\) is <strong>left truncated</strong>
                        at time \\(V\\) if the subject is observed only when \\(T^* > V\\).
                        Subjects with \\(T^* \\leq V\\) are never included in the study. This is
                        also called <strong>delayed entry</strong>.</p>
                        <p>Formally, the observed data are \\((T, \\delta, V)\\) for subjects with
                        \\(T > V\\), where \\(V\\) is the left truncation time.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 13.7 (Left Truncation in Practice)</div>
                    <div class="env-body">
                        <p><strong>Retirement community study:</strong> Researchers study
                        survival of residents in a retirement community. A person is observed
                        only if they survive long enough to enter the community (say, at age 65).
                        Anyone who dies before age 65 is never part of the study. Here,
                        \\(V = 65\\) is the left truncation time and \\(T^*\\) is the age at
                        death.</p>
                        <p><strong>Insurance claims:</strong> A study of time to first claim
                        after policy purchase can only observe policyholders who are still
                        active when the study begins. Those who filed claims and left before
                        the study start are truncated.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 13.11 (Left Censoring)</div>
                    <div class="env-body">
                        <p>A subject is <strong>left censored</strong> at time \\(L\\) if we know
                        only that \\(T^* < L\\). Unlike left truncation, the subject <em>is</em>
                        included in the sample; we simply do not know the exact event time.</p>
                        <p>More precisely, the observation is \\((L, \\delta_L)\\) where
                        \\(\\delta_L = 1\\) indicates \\(T^* < L\\) (left censored) and
                        \\(\\delta_L = 0\\) indicates \\(T^* \\geq L\\) (not yet censored from the
                        left).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (Left Censoring vs. Left Truncation)</div>
                    <div class="env-body">
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="padding:6px 8px;text-align:left;"></th>
                                <th style="padding:6px 8px;text-align:center;">Left Censoring</th>
                                <th style="padding:6px 8px;text-align:center;">Left Truncation</th>
                            </tr>
                            <tr>
                                <td style="padding:6px 8px;font-weight:bold;">Subject in sample?</td>
                                <td style="padding:6px 8px;text-align:center;">Yes</td>
                                <td style="padding:6px 8px;text-align:center;">Only if \\(T^* > V\\)</td>
                            </tr>
                            <tr>
                                <td style="padding:6px 8px;font-weight:bold;">What is unknown?</td>
                                <td style="padding:6px 8px;text-align:center;">Exact event time (known \\(T^* < L\\))</td>
                                <td style="padding:6px 8px;text-align:center;">Existence of subject</td>
                            </tr>
                            <tr>
                                <td style="padding:6px 8px;font-weight:bold;">Effect on analysis</td>
                                <td style="padding:6px 8px;text-align:center;">Modifies the likelihood</td>
                                <td style="padding:6px 8px;text-align:center;">Modifies the risk set</td>
                            </tr>
                        </table>
                        <p>Treating left truncation as left censoring (or vice versa) will produce
                        biased estimates. The distinction is critical in practice.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 13.5 (Kaplan-Meier with Left Truncation)</div>
                    <div class="env-body">
                        <p>Under left truncation, the KM estimator is modified by adjusting the
                        risk set. A subject with truncation time \\(V_i\\) enters the risk set
                        only at time \\(V_i\\). The modified estimator is:</p>
                        \\[
                            \\hat{S}(t) = \\prod_{j:\\,t_j \\leq t} \\left(1 - \\frac{d_j}{n_j^*}\\right),
                        \\]
                        <p>where \\(n_j^*\\) is the number of subjects with \\(V_i < t_j \\leq T_i\\),
                        i.e., subjects who have entered the study and have not yet experienced
                        the event or been censored before time \\(t_j\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 13.8 (KM with Delayed Entry)</div>
                    <div class="env-body">
                        <p>Consider 5 subjects in a retirement community study. Each enters the
                        study at a different age (left truncation) and is followed until death
                        or censoring:</p>
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="padding:4px 8px;">Subject</th>
                                <th style="padding:4px 8px;text-align:center;">Entry age \\(V_i\\)</th>
                                <th style="padding:4px 8px;text-align:center;">Exit age \\(T_i\\)</th>
                                <th style="padding:4px 8px;text-align:center;">Status \\(\\delta_i\\)</th>
                            </tr>
                            <tr><td style="padding:4px 8px;">1</td><td style="padding:4px 8px;text-align:center;">68</td><td style="padding:4px 8px;text-align:center;">73</td><td style="padding:4px 8px;text-align:center;">1 (death)</td></tr>
                            <tr><td style="padding:4px 8px;">2</td><td style="padding:4px 8px;text-align:center;">70</td><td style="padding:4px 8px;text-align:center;">76</td><td style="padding:4px 8px;text-align:center;">0 (censored)</td></tr>
                            <tr><td style="padding:4px 8px;">3</td><td style="padding:4px 8px;text-align:center;">65</td><td style="padding:4px 8px;text-align:center;">71</td><td style="padding:4px 8px;text-align:center;">1 (death)</td></tr>
                            <tr><td style="padding:4px 8px;">4</td><td style="padding:4px 8px;text-align:center;">72</td><td style="padding:4px 8px;text-align:center;">80</td><td style="padding:4px 8px;text-align:center;">1 (death)</td></tr>
                            <tr><td style="padding:4px 8px;">5</td><td style="padding:4px 8px;text-align:center;">66</td><td style="padding:4px 8px;text-align:center;">78</td><td style="padding:4px 8px;text-align:center;">1 (death)</td></tr>
                        </table>
                        <p>At age 71 (the first event time), the risk set includes subjects who
                        have entered (\\(V_i < 71\\)) and not yet exited: subjects 1, 2, 3, 5.
                        Subject 4 has \\(V_4 = 72 > 71\\), so they have not yet entered the risk
                        set. Thus \\(n_1^* = 4\\).</p>
                        <p>Without the truncation adjustment, we might incorrectly count all 5
                        subjects as at risk at age 71, diluting the estimated hazard.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Right Truncation)</div>
                    <div class="env-body">
                        <p><strong>Right truncation</strong> occurs when only subjects who have
                        already experienced the event by a certain time are included in the
                        sample. For example, a study of AIDS incubation time that recruits only
                        diagnosed patients (those who have already developed AIDS) involves right
                        truncation. Each subject's event time \\(T^*\\) must satisfy \\(T^* \\leq R\\)
                        for some right truncation time \\(R\\). The risk set must be modified
                        accordingly, and the KM estimator is replaced by a reverse-time
                        version.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a study of time to recurrence of a disease, patients must survive initial surgery to be enrolled. Patient enrollment begins 30 days post-surgery. (a) Identify the type of incomplete observation. (b) How should the risk set be defined for the KM estimator? (c) What happens if we ignore the truncation and start the KM curve at day 0?',
                    hint: 'Think about whether patients who die within 30 days of surgery would ever appear in the dataset.',
                    solution: '(a) This is <strong>left truncation</strong> with truncation time \\(V = 30\\) days. Patients who die or recur within 30 days of surgery never enter the study. (b) The risk set at any time \\(t > 30\\) should include only patients who have entered the study (survived past 30 days) and have not yet experienced recurrence or been censored. The modified KM estimator estimates the <em>conditional</em> survival function \\(S(t) / S(30)\\), which is the probability of surviving to time \\(t\\) given survival past 30 days. (c) Ignoring the truncation and starting the KM curve at day 0 would overestimate the survival probability, because the sample is biased toward survivors. In effect, we would be treating the conditional survival probability as the unconditional one, producing estimates of \\(S(t)\\) that are too high for all \\(t\\).'
                },
                {
                    question: 'Distinguish left censoring from left truncation in each scenario: (a) A water quality study measures the time until bacterial contamination exceeds a threshold. Some samples already exceed the threshold when first tested. (b) A cohort study of occupational disease recruits only current employees at a factory. Workers who left the factory before the study began are not included.',
                    hint: 'Ask: Is the subject in the sample? If yes but with incomplete information, it is censoring. If the subject is excluded entirely, it is truncation.',
                    solution: '(a) <strong>Left censoring.</strong> The contaminated samples are in the dataset; we know only that the threshold was exceeded before the first test. The observation is \\(T^* < L\\) where \\(L\\) is the first measurement time. We have partial information about each such sample. (b) <strong>Left truncation.</strong> Workers who left before the study began are completely absent from the dataset. We do not even know they existed (from the study\'s perspective). A current employee with entry time \\(V\\) (when they started at the factory) is observed only because \\(T^* > V_{\\text{study start}}\\). The risk set must be adjusted for this delayed entry; workers contribute person-time only from the study start date.'
                }
            ]
        }
    ]
});
