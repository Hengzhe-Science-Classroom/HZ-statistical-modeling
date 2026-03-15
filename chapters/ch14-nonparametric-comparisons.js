window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: 'Nonparametric Comparisons',
    subtitle: 'Log-Rank Tests and Group Comparisons',
    sections: [
        // ============================================================
        // SECTION 1: The Log-Rank Test
        // ============================================================
        {
            id: 'ch14-sec01',
            title: 'The Log-Rank Test',
            content: `
                <h2>The Log-Rank Test</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Section Overview</div>
                    <div class="env-body">
                        <p>Having estimated survival curves via the Kaplan-Meier estimator in Chapter 13, we now address
                        the fundamental question: <strong>do two or more groups have the same survival experience?</strong>
                        The log-rank test is the most widely used nonparametric test for this comparison. It is optimal when
                        the proportional hazards assumption holds, making it a natural companion to the Cox model we study
                        in Chapter 15.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Core Idea</div>
                    <div class="env-body">
                        <p>Suppose we observe survival data from two treatment groups. At each distinct event (death) time,
                        we can count how many events occurred in each group and compare that to how many we would
                        <em>expect</em> if both groups had the same underlying hazard. The log-rank test aggregates these
                        discrepancies across all event times. If the groups truly share the same hazard, these discrepancies
                        should be small relative to their expected variability.</p>
                    </div>
                </div>

                <h3>Setup and Notation</h3>

                <p>Consider two groups (\\(g = 1, 2\\)). Let \\(t_1 < t_2 < \\cdots < t_D\\) denote the \\(D\\)
                distinct observed event times (pooling both groups). At each event time \\(t_j\\):</p>

                <ul>
                    <li>\\(d_{1j}\\): number of events in group 1</li>
                    <li>\\(d_{2j}\\): number of events in group 2</li>
                    <li>\\(d_j = d_{1j} + d_{2j}\\): total events</li>
                    <li>\\(n_{1j}\\): number at risk in group 1 just before \\(t_j\\)</li>
                    <li>\\(n_{2j}\\): number at risk in group 2 just before \\(t_j\\)</li>
                    <li>\\(n_j = n_{1j} + n_{2j}\\): total at risk</li>
                </ul>

                <div class="env-block definition">
                    <div class="env-title">Definition 14.1 (Expected Events Under the Null)</div>
                    <div class="env-body">
                        <p>Under \\(H_0: S_1(t) = S_2(t)\\) for all \\(t\\), the conditional distribution of \\(d_{1j}\\)
                        given the marginals \\(d_j, n_{1j}, n_{2j}\\) is hypergeometric. The expected number of events in
                        group 1 at time \\(t_j\\) is:</p>
                        \\[
                            e_{1j} = \\frac{n_{1j} \\, d_j}{n_j}
                        \\]
                        <p>and the (hypergeometric) variance is:</p>
                        \\[
                            v_j = \\frac{n_{1j} \\, n_{2j} \\, d_j \\, (n_j - d_j)}{n_j^2 \\, (n_j - 1)}
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 14.1 (Log-Rank Test Statistic)</div>
                    <div class="env-body">
                        <p>The log-rank (Mantel-Cox) test statistic is:</p>
                        \\[
                            Z_{\\text{LR}} = \\frac{\\sum_{j=1}^{D} (d_{1j} - e_{1j})}{\\sqrt{\\sum_{j=1}^{D} v_j}}
                        \\]
                        <p>Under \\(H_0\\), \\(Z_{\\text{LR}} \\xrightarrow{d} N(0,1)\\) as the sample size grows.
                        Equivalently, \\(\\chi^2_{\\text{LR}} = Z_{\\text{LR}}^2\\) follows a \\(\\chi^2_1\\) distribution
                        asymptotically.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Sketch of Proof</div>
                    <div class="env-body">
                        <p>At each event time \\(t_j\\), condition on the total events \\(d_j\\) and the risk sets
                        \\(n_{1j}, n_{2j}\\). Under \\(H_0\\), the number of events in group 1 follows a hypergeometric
                        distribution (we are sampling \\(d_j\\) events without replacement from a risk set containing
                        \\(n_{1j}\\) group-1 and \\(n_{2j}\\) group-2 subjects).</p>

                        <p>The mean and variance of the hypergeometric follow immediately. Independence across distinct
                        event times (conditional on the risk sets) allows us to sum the numerator and denominator
                        separately. A martingale central limit theorem (applied to the counting process
                        \\(N_1(t) - \\int_0^t \\frac{n_1(s)}{n(s)} \\, dN(s)\\)) establishes asymptotic normality.</p>
                    <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Connection to Counting Processes)</div>
                    <div class="env-body">
                        <p>In the counting process formulation, define \\(M_1(t) = N_1(t) - \\int_0^t \\frac{n_1(s)}{n(s)} dN(s)\\).
                        This is a martingale under \\(H_0\\), and the log-rank statistic equals
                        \\(M_1(\\infty) / \\sqrt{\\langle M_1 \\rangle(\\infty)}\\),
                        where \\(\\langle M_1 \\rangle\\) is the predictable variation process. This connects to the
                        theory of stochastic integration and provides a unified framework for all weighted log-rank tests.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 14.1 (Clinical Trial)</div>
                    <div class="env-body">
                        <p>A clinical trial compares a new treatment (group 1, \\(n = 20\\)) versus standard care
                        (group 2, \\(n = 20\\)). Suppose at time \\(t = 6\\) months, there are \\(d_1 = 2\\) events in
                        group 1, \\(d_2 = 5\\) events in group 2, with \\(n_1 = 18\\) and \\(n_2 = 16\\) at risk.</p>

                        <p>Expected events in group 1: \\(e_1 = \\frac{18 \\times 7}{34} = 3.706\\).</p>
                        <p>Contribution to numerator: \\(d_1 - e_1 = 2 - 3.706 = -1.706\\).</p>
                        <p>Variance contribution: \\(v = \\frac{18 \\times 16 \\times 7 \\times 27}{34^2 \\times 33} = 1.432\\).</p>

                        <p>A negative overall sum would suggest group 1 has fewer events than expected, consistent with
                        the treatment being beneficial.</p>
                    </div>
                </div>

                <h3>Properties of the Log-Rank Test</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 14.2 (Optimality Under Proportional Hazards)</div>
                    <div class="env-body">
                        <p>If the true alternative is \\(h_1(t) = e^\\beta h_2(t)\\) for some \\(\\beta \\neq 0\\)
                        (proportional hazards), then the log-rank test is the locally most powerful rank test. That is,
                        it maximizes asymptotic power against proportional hazards alternatives.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (When Log-Rank May Not Be Best)</div>
                    <div class="env-body">
                        <p>When the hazard ratio changes over time (non-proportional hazards), the log-rank test may have
                        reduced power. For example, if the treatment effect is strongest early (as in surgical interventions),
                        a Gehan-Wilcoxon test may be preferable. If the effect emerges late (as in immunotherapy), the
                        standard log-rank test can miss the signal. Weighted variants address these situations.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch14-logrank-km"></div>
            `,
            visualizations: [
                {
                    id: 'ch14-logrank-km',
                    title: 'Log-Rank Test: Two Kaplan-Meier Curves',
                    description: 'Adjust the hazard ratio between two groups and observe the KM curves and the log-rank test statistic. Under the null (HR = 1), the curves overlap and the test statistic is small.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 60, originY: 360
                        });

                        var hr = 1.0;
                        var nPerGroup = 40;

                        function generateData(hazardRatio) {
                            var group1 = [];
                            var group2 = [];
                            var baseLambda = 0.05;
                            // Use a fixed seed approach for reproducibility within a draw
                            for (var i = 0; i < nPerGroup; i++) {
                                var t1 = VizEngine.randomExponential(baseLambda);
                                var c1 = VizEngine.randomExponential(0.02);
                                group1.push({ time: Math.min(t1, c1), event: t1 <= c1 ? 1 : 0 });

                                var t2 = VizEngine.randomExponential(baseLambda * hazardRatio);
                                var c2 = VizEngine.randomExponential(0.02);
                                group2.push({ time: Math.min(t2, c2), event: t2 <= c2 ? 1 : 0 });
                            }
                            return { group1: group1, group2: group2 };
                        }

                        function kaplanMeier(data) {
                            var sorted = data.slice().sort(function(a, b) { return a.time - b.time; });
                            var n = sorted.length;
                            var surv = 1.0;
                            var steps = [{ time: 0, surv: 1.0 }];
                            var atRisk = n;
                            for (var i = 0; i < sorted.length; i++) {
                                if (sorted[i].event === 1) {
                                    surv *= (atRisk - 1) / atRisk;
                                    steps.push({ time: sorted[i].time, surv: surv });
                                }
                                atRisk--;
                            }
                            return steps;
                        }

                        function computeLogRank(g1, g2) {
                            var all = [];
                            for (var i = 0; i < g1.length; i++) {
                                all.push({ time: g1[i].time, event: g1[i].event, group: 1 });
                            }
                            for (var i = 0; i < g2.length; i++) {
                                all.push({ time: g2[i].time, event: g2[i].event, group: 2 });
                            }
                            all.sort(function(a, b) { return a.time - b.time; });

                            var eventTimes = [];
                            for (var i = 0; i < all.length; i++) {
                                if (all[i].event === 1) {
                                    var t = all[i].time;
                                    if (eventTimes.length === 0 || eventTimes[eventTimes.length - 1] !== t) {
                                        eventTimes.push(t);
                                    }
                                }
                            }

                            var numSum = 0;
                            var varSum = 0;
                            var n1 = g1.length;
                            var n2 = g2.length;

                            // Build sorted arrays for risk set calculation
                            var all1 = g1.slice().sort(function(a, b) { return a.time - b.time; });
                            var all2 = g2.slice().sort(function(a, b) { return a.time - b.time; });
                            var idx1 = 0;
                            var idx2 = 0;
                            var atRisk1 = g1.length;
                            var atRisk2 = g2.length;
                            var ptr1 = 0;
                            var ptr2 = 0;

                            for (var j = 0; j < eventTimes.length; j++) {
                                var tj = eventTimes[j];

                                // Remove those who left before tj
                                while (ptr1 < all1.length && all1[ptr1].time < tj) {
                                    ptr1++;
                                }
                                while (ptr2 < all2.length && all2[ptr2].time < tj) {
                                    ptr2++;
                                }
                                atRisk1 = all1.length - ptr1;
                                atRisk2 = all2.length - ptr2;

                                // Count events at tj
                                var d1j = 0;
                                var d2j = 0;
                                for (var i = 0; i < all.length; i++) {
                                    if (all[i].time === tj && all[i].event === 1) {
                                        if (all[i].group === 1) d1j++;
                                        else d2j++;
                                    }
                                }
                                var dj = d1j + d2j;
                                var nj = atRisk1 + atRisk2;

                                if (nj <= 1) continue;

                                var e1j = atRisk1 * dj / nj;
                                var vj = atRisk1 * atRisk2 * dj * (nj - dj) / (nj * nj * (nj - 1));

                                numSum += (d1j - e1j);
                                varSum += vj;
                            }

                            var Z = varSum > 0 ? numSum / Math.sqrt(varSum) : 0;
                            var chi2 = Z * Z;
                            // p-value from chi-squared(1)
                            var p = 1 - VizEngine.normalCDF(Math.sqrt(chi2)) * 2 + 1;
                            p = 2 * (1 - VizEngine.normalCDF(Math.abs(Z)));
                            return { Z: Z, chi2: chi2, p: p, numSum: numSum, varSum: varSum };
                        }

                        var currentData = generateData(hr);

                        function draw() {
                            viz.clear();

                            var maxTime = 0;
                            for (var i = 0; i < currentData.group1.length; i++) {
                                maxTime = Math.max(maxTime, currentData.group1[i].time);
                            }
                            for (var i = 0; i < currentData.group2.length; i++) {
                                maxTime = Math.max(maxTime, currentData.group2[i].time);
                            }
                            maxTime = Math.min(maxTime, 80);

                            var ctx = viz.ctx;
                            var plotLeft = 60;
                            var plotRight = 520;
                            var plotTop = 30;
                            var plotBottom = 320;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;

                            // Draw grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var i = 0; i <= 10; i++) {
                                var x = plotLeft + plotW * i / 10;
                                ctx.beginPath(); ctx.moveTo(x, plotTop); ctx.lineTo(x, plotBottom); ctx.stroke();
                                var y = plotTop + plotH * i / 10;
                                ctx.beginPath(); ctx.moveTo(plotLeft, y); ctx.lineTo(plotRight, y); ctx.stroke();
                            }

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 5; i++) {
                                var tVal = maxTime * i / 5;
                                var x = plotLeft + plotW * i / 5;
                                ctx.fillText(tVal.toFixed(0), x, plotBottom + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var i = 0; i <= 5; i++) {
                                var sVal = i / 5;
                                var y = plotBottom - plotH * i / 5;
                                ctx.fillText(sVal.toFixed(1), plotLeft - 5, y);
                            }

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Time', (plotLeft + plotRight) / 2, plotBottom + 22);
                            ctx.save();
                            ctx.translate(15, (plotTop + plotBottom) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Survival Probability', 0, 0);
                            ctx.restore();

                            // KM curves
                            var km1 = kaplanMeier(currentData.group1);
                            var km2 = kaplanMeier(currentData.group2);

                            function drawKM(steps, color) {
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var i = 0; i < steps.length; i++) {
                                    var x = plotLeft + (steps[i].time / maxTime) * plotW;
                                    var y = plotBottom - steps[i].surv * plotH;
                                    if (i === 0) {
                                        ctx.moveTo(x, y);
                                    } else {
                                        // Step function: horizontal then vertical
                                        var prevY = plotBottom - steps[i - 1].surv * plotH;
                                        ctx.lineTo(x, prevY);
                                        ctx.lineTo(x, y);
                                    }
                                }
                                // Extend to max time
                                if (steps.length > 0) {
                                    var lastSurv = steps[steps.length - 1].surv;
                                    ctx.lineTo(plotRight, plotBottom - lastSurv * plotH);
                                }
                                ctx.stroke();
                            }

                            drawKM(km1, viz.colors.blue);
                            drawKM(km2, viz.colors.orange);

                            // Compute log-rank
                            var lr = computeLogRank(currentData.group1, currentData.group2);

                            // Legend and statistics
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(plotLeft + 10, plotTop + 8, 20, 3);
                            ctx.fillText('Group 1 (baseline)', plotLeft + 35, plotTop + 14);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(plotLeft + 10, plotTop + 26, 20, 3);
                            ctx.fillText('Group 2 (HR = ' + hr.toFixed(2) + ')', plotLeft + 35, plotTop + 32);

                            // Test results box
                            ctx.fillStyle = 'rgba(20, 20, 50, 0.85)';
                            ctx.fillRect(plotRight - 210, plotTop + 5, 200, 65);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(plotRight - 210, plotTop + 5, 200, 65);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.fillText('Log-Rank Test', plotRight - 200, plotTop + 22);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Z = ' + lr.Z.toFixed(3), plotRight - 200, plotTop + 38);
                            ctx.fillText('chi2 = ' + lr.chi2.toFixed(3), plotRight - 200, plotTop + 52);
                            var pColor = lr.p < 0.05 ? viz.colors.red : viz.colors.green;
                            ctx.fillStyle = pColor;
                            ctx.fillText('p = ' + (lr.p < 0.001 ? '< 0.001' : lr.p.toFixed(3)), plotRight - 200, plotTop + 66);
                        }

                        var hrSlider = VizEngine.createSlider(controls, 'Hazard Ratio', 0.3, 3.0, hr, 0.1, function(val) {
                            hr = val;
                            currentData = generateData(hr);
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Sample', function() {
                            currentData = generateData(hr);
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a two-group survival study, at a particular event time there are \\(n_1 = 25\\) at risk in group 1, \\(n_2 = 30\\) at risk in group 2, and \\(d = 4\\) total events (with \\(d_1 = 1\\) in group 1). Compute the expected events \\(e_1\\) and the hypergeometric variance \\(v\\) at this time point.',
                    hint: 'Use \\(e_1 = n_1 d / n\\) and \\(v = n_1 n_2 d (n - d) / [n^2(n-1)]\\) where \\(n = n_1 + n_2\\).',
                    solution: 'We have \\(n = 25 + 30 = 55\\). Then:<br><br>\\[e_1 = \\frac{25 \\times 4}{55} = \\frac{100}{55} \\approx 1.818\\]<br>\\[v = \\frac{25 \\times 30 \\times 4 \\times (55 - 4)}{55^2 \\times (55 - 1)} = \\frac{25 \\times 30 \\times 4 \\times 51}{3025 \\times 54} = \\frac{153000}{163350} \\approx 0.937\\]<br>The contribution to the log-rank numerator from this time point is \\(d_1 - e_1 = 1 - 1.818 = -0.818\\), suggesting group 1 experienced fewer events than expected.'
                },
                {
                    question: 'Explain why the log-rank test is optimal under proportional hazards alternatives. What connection does this have to the score test for the Cox proportional hazards model?',
                    hint: 'Think about the score function of the Cox partial likelihood evaluated at \\(\\beta = 0\\).',
                    solution: 'The log-rank test statistic is algebraically identical to the score test for the Cox proportional hazards model evaluated at \\(\\beta = 0\\) (i.e., under the null). In the Cox model \\(h(t|x) = h_0(t) \\exp(\\beta x)\\) with \\(x \\in \\{0, 1\\}\\) denoting group membership, the score function at \\(\\beta = 0\\) reduces to \\(U(0) = \\sum_j (d_{1j} - e_{1j})\\), which is exactly the log-rank numerator. Since score tests are locally most powerful for the parametric family they are derived from, the log-rank test achieves maximum local asymptotic power against proportional hazards alternatives. Under non-proportional hazards, this optimality no longer holds, motivating weighted variants.'
                },
                {
                    question: 'A study reports a log-rank chi-squared statistic of \\(\\chi^2 = 6.84\\) with 1 degree of freedom when comparing two treatment arms. (a) What is the corresponding p-value? (b) If the study had 50 events per group, roughly what hazard ratio does this correspond to?',
                    hint: 'For (a), compare to \\(\\chi^2_1\\) critical values. For (b), use the approximation \\(\\chi^2 \\approx D (\\log \\text{HR})^2 / 4\\) where \\(D\\) is total events.',
                    solution: '(a) The p-value is \\(P(\\chi^2_1 > 6.84) \\approx 0.0089\\). Since \\(\\chi^2_{1, 0.01} = 6.635\\), we have \\(p < 0.01\\), providing strong evidence against equal survival.<br><br>(b) Using the approximation for equal group sizes with \\(D = 100\\) total events:<br>\\[\\chi^2 \\approx \\frac{D (\\log \\text{HR})^2}{4}\\]<br>\\[6.84 \\approx \\frac{100 (\\log \\text{HR})^2}{4}\\]<br>\\[(\\log \\text{HR})^2 \\approx 0.2736\\]<br>\\[\\log \\text{HR} \\approx \\pm 0.523\\]<br>\\[\\text{HR} \\approx e^{0.523} \\approx 1.69 \\quad \\text{or} \\quad e^{-0.523} \\approx 0.59\\]<br>So the hazard ratio is approximately 1.69 (or its reciprocal 0.59), depending on which group has higher hazard.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Weighted Log-Rank Tests
        // ============================================================
        {
            id: 'ch14-sec02',
            title: 'Weighted Log-Rank Tests',
            content: `
                <h2>Weighted Log-Rank Tests: Gehan, Tarone-Ware, Peto</h2>

                <div class="env-block intuition">
                    <div class="env-title">Motivation</div>
                    <div class="env-body">
                        <p>The standard log-rank test weights all event times equally. But sometimes the signal of a
                        treatment difference is concentrated in certain time periods. For instance, a surgical intervention
                        may show its benefit early (before post-operative recovery equalizes groups), while an immunotherapy
                        may only diverge from control after the immune response has time to develop. <strong>Weighted
                        log-rank tests</strong> assign different importance to different event times, allowing the
                        statistician to direct power toward the most informative part of the survival curve.</p>
                    </div>
                </div>

                <h3>General Framework</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 14.2 (Weighted Log-Rank Statistic)</div>
                    <div class="env-body">
                        <p>The general weighted log-rank statistic replaces the unweighted sum with:</p>
                        \\[
                            Z_w = \\frac{\\sum_{j=1}^{D} w_j \\, (d_{1j} - e_{1j})}{\\sqrt{\\sum_{j=1}^{D} w_j^2 \\, v_j}}
                        \\]
                        <p>where \\(w_j \\geq 0\\) is a weight assigned to event time \\(t_j\\). Different choices of
                        \\(w_j\\) define different members of the \\(G^\\rho\\) family and related tests.</p>
                    </div>
                </div>

                <h3>Common Weight Functions</h3>

                <p>The most widely used weighted log-rank tests belong to the Fleming-Harrington \\(G^{\\rho, \\gamma}\\)
                family, with weights \\(w_j = [\\hat{S}(t_j^-)]^\\rho \\, [1 - \\hat{S}(t_j^-)]^\\gamma\\), where
                \\(\\hat{S}\\) is the pooled Kaplan-Meier estimate. Special cases include:</p>

                <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
                    <thead>
                        <tr style="border-bottom: 2px solid #30363d;">
                            <th style="text-align:left; padding:8px; color:#c9d1d9;">Test</th>
                            <th style="text-align:left; padding:8px; color:#c9d1d9;">Weight \\(w_j\\)</th>
                            <th style="text-align:left; padding:8px; color:#c9d1d9;">\\((\\rho, \\gamma)\\)</th>
                            <th style="text-align:left; padding:8px; color:#c9d1d9;">Emphasis</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid #21262d;">
                            <td style="padding:8px; color:#c9d1d9;">Log-rank (Mantel-Cox)</td>
                            <td style="padding:8px; color:#c9d1d9;">\\(1\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">\\((0, 0)\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">Equal across all times</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #21262d;">
                            <td style="padding:8px; color:#c9d1d9;">Gehan-Breslow-Wilcoxon</td>
                            <td style="padding:8px; color:#c9d1d9;">\\(n_j\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">-</td>
                            <td style="padding:8px; color:#c9d1d9;">Early differences (large risk set)</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #21262d;">
                            <td style="padding:8px; color:#c9d1d9;">Tarone-Ware</td>
                            <td style="padding:8px; color:#c9d1d9;">\\(\\sqrt{n_j}\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">-</td>
                            <td style="padding:8px; color:#c9d1d9;">Compromise between log-rank and Gehan</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #21262d;">
                            <td style="padding:8px; color:#c9d1d9;">Peto-Peto</td>
                            <td style="padding:8px; color:#c9d1d9;">\\(\\tilde{S}(t_j)\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">\\(\\approx (1, 0)\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">Early differences (survivalweighted)</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #21262d;">
                            <td style="padding:8px; color:#c9d1d9;">Fleming-Harrington \\(G^{1,1}\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">\\(\\hat{S}(t_j^-)[1 - \\hat{S}(t_j^-)]\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">\\((1, 1)\\)</td>
                            <td style="padding:8px; color:#c9d1d9;">Middle of follow-up</td>
                        </tr>
                    </tbody>
                </table>

                <div class="env-block definition">
                    <div class="env-title">Definition 14.3 (Peto-Peto Survival Estimate)</div>
                    <div class="env-body">
                        <p>The Peto-Peto test uses a modified Kaplan-Meier estimate as its weight:</p>
                        \\[
                            \\tilde{S}(t_j) = \\prod_{k: t_k \\leq t_j} \\left(1 - \\frac{d_k}{n_k + 1}\\right)
                        \\]
                        <p>This avoids the issue of the standard KM estimate being based on the same data used for weighting,
                        providing a more stable weight at late time points where few subjects remain.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 14.1 (Asymptotic Distribution of Weighted Tests)</div>
                    <div class="env-body">
                        <p>Under \\(H_0: S_1 = S_2\\), all weighted log-rank statistics \\(Z_w \\xrightarrow{d} N(0,1)\\)
                        provided the weights are predictable (depend only on information available just before each event
                        time) and satisfy mild regularity conditions. The proof uses the predictable variation of the
                        weighted counting process martingale.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 14.2 (Choosing the Right Weight)</div>
                    <div class="env-body">
                        <p>Consider a cancer trial comparing immunotherapy versus chemotherapy. The immunotherapy arm
                        may show no benefit (or even slightly worse survival) in the first few months while the immune
                        response develops, but then substantially better survival later.</p>

                        <p>In this "delayed effect" scenario:</p>
                        <ul>
                            <li>The <strong>log-rank test</strong> may underperform because it gives equal weight to the
                            early period (where immunotherapy appears worse) and the late period (where it excels).</li>
                            <li>The <strong>Gehan test</strong> would be even worse, emphasizing the early disadvantage.</li>
                            <li>A <strong>Fleming-Harrington \\(G^{0,1}\\)</strong> test with weight
                            \\(w_j = 1 - \\hat{S}(t_j^-)\\) emphasizes later times and would be most powerful here.</li>
                        </ul>

                        <p>However, the weight function should be chosen <em>a priori</em> based on scientific reasoning,
                        not after seeing the data, to avoid inflating the type I error rate.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Caution: Pre-specification of Weights</div>
                    <div class="env-body">
                        <p>Selecting the weight function after examining the data (data snooping) invalidates the nominal
                        significance level. In clinical trials, the choice of primary test (log-rank, weighted log-rank,
                        or a combination) must be pre-specified in the statistical analysis plan. If multiple weighted
                        tests are planned, a multiplicity adjustment (such as max-combo tests) is needed.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'For the Gehan-Breslow-Wilcoxon test, the weight at each event time is \\(w_j = n_j\\) (total number at risk). Explain intuitively why this gives more weight to early event times, and discuss a scenario where this test would be more powerful than the standard log-rank test.',
                    hint: 'At early times, more subjects are still in the study, so \\(n_j\\) is large. Think about what happens as subjects are censored or experience events.',
                    solution: 'At the beginning of follow-up, nearly all subjects are still at risk, so \\(n_j\\) is close to the total sample size. As time passes, subjects experience events or are censored, reducing \\(n_j\\). Thus the Gehan weight naturally decreases over time, emphasizing early differences.<br><br>The Gehan test is more powerful than the log-rank test when the treatment effect is concentrated early. For example, in a surgical trial comparing immediate surgery versus watchful waiting for an operable condition, surgery may confer an immediate survival benefit that diminishes over time as late complications (infections, recurrence) affect the surgical group. The crossing hazard pattern (surgery better early, possibly worse later) favors the Gehan test.<br><br>However, the Gehan test has a notable limitation: it is not purely a test of \\(H_0: S_1 = S_2\\). When censoring patterns differ between groups, the Gehan test can reject even when survival functions are identical, because the weights depend on the combined risk set which is affected by differential censoring.'
                },
                {
                    question: 'Consider the Fleming-Harrington \\(G^{\\rho, \\gamma}\\) family. Show that when \\(\\rho = 0\\) and \\(\\gamma = 0\\), the test reduces to the standard log-rank test. Then describe what happens to the weight function as \\(\\rho\\) increases with \\(\\gamma = 0\\).',
                    hint: 'Recall \\(w_j = [\\hat{S}(t_j^-)]^\\rho [1 - \\hat{S}(t_j^-)]^\\gamma\\). At the start of follow-up, \\(\\hat{S}(t_j^-)\\) is close to 1.',
                    solution: 'When \\(\\rho = 0, \\gamma = 0\\):<br>\\[w_j = [\\hat{S}(t_j^-)]^0 [1 - \\hat{S}(t_j^-)]^0 = 1 \\times 1 = 1\\]<br>This gives uniform weights across all event times, which is exactly the standard log-rank test.<br><br>When \\(\\gamma = 0\\) and \\(\\rho > 0\\):<br>\\[w_j = [\\hat{S}(t_j^-)]^\\rho\\]<br>Early in follow-up, \\(\\hat{S}(t_j^-)\\) is close to 1, so \\(w_j \\approx 1\\). As time progresses and \\(\\hat{S}\\) decreases, \\(w_j\\) decreases toward 0. The larger \\(\\rho\\) is, the more rapidly the weights decay. At \\(\\rho = 1\\), this approximates the Peto-Peto test. At large \\(\\rho\\), the test effectively considers only events that occur while the pooled survival probability is still high (early events).<br><br>Conversely, \\(\\rho = 0, \\gamma > 0\\) gives \\(w_j = [1 - \\hat{S}(t_j^-)]^\\gamma\\), which starts near 0 and increases as the survival function drops, emphasizing late differences.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Stratified Log-Rank Tests
        // ============================================================
        {
            id: 'ch14-sec03',
            title: 'Stratified Log-Rank Tests',
            content: `
                <h2>Stratified Log-Rank Tests</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why Stratify?</div>
                    <div class="env-body">
                        <p>In practice, we often want to compare two treatments while controlling for a confounding
                        variable. For instance, a multi-center clinical trial may have patients with different baseline
                        risk profiles at each center. The <strong>stratified log-rank test</strong> performs the comparison
                        within each stratum (center) and then combines the evidence, analogous to the Cochran-Mantel-Haenszel
                        test for categorical data.</p>
                    </div>
                </div>

                <h3>Construction</h3>

                <p>Suppose we have \\(K\\) strata (e.g., hospitals, age groups, disease stages). Within stratum \\(k\\),
                define the log-rank components as before:</p>

                <ul>
                    <li>\\(O_{1k} - E_{1k} = \\sum_j (d_{1jk} - e_{1jk})\\): observed minus expected events in group 1, stratum \\(k\\)</li>
                    <li>\\(V_k = \\sum_j v_{jk}\\): variance within stratum \\(k\\)</li>
                </ul>

                <div class="env-block definition">
                    <div class="env-title">Definition 14.4 (Stratified Log-Rank Test)</div>
                    <div class="env-body">
                        <p>The stratified log-rank test statistic combines across strata:</p>
                        \\[
                            Z_{\\text{strat}} = \\frac{\\sum_{k=1}^{K} (O_{1k} - E_{1k})}{\\sqrt{\\sum_{k=1}^{K} V_k}}
                        \\]
                        <p>Under \\(H_0: S_1(t) = S_2(t)\\) within each stratum, \\(Z_{\\text{strat}} \\xrightarrow{d} N(0,1)\\).</p>
                        <p>Equivalently, \\(\\chi^2_{\\text{strat}} = Z_{\\text{strat}}^2 \\sim \\chi^2_1\\) asymptotically.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 14.3 (Validity of the Stratified Test)</div>
                    <div class="env-body">
                        <p>The stratified log-rank test is valid under the following conditions:</p>
                        <ol>
                            <li>Within each stratum, the null hypothesis is \\(H_0: h_{1k}(t) = h_{2k}(t)\\) for all \\(t\\).</li>
                            <li>The baseline hazard \\(h_{0k}(t)\\) can differ arbitrarily across strata.</li>
                            <li>The treatment effect (hazard ratio) is assumed to be the same across strata under the alternative.</li>
                        </ol>
                        <p>The test does <strong>not</strong> require the baseline hazards to be equal across strata.
                        This is the key advantage: we test for a common treatment effect while allowing for arbitrary
                        stratum-specific survival patterns.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Connection to the Stratified Cox Model)</div>
                    <div class="env-body">
                        <p>Just as the unstratified log-rank test is the score test for the Cox model, the stratified
                        log-rank test is the score test for the <strong>stratified Cox model</strong>:</p>
                        \\[
                            h_k(t | x) = h_{0k}(t) \\exp(\\beta x)
                        \\]
                        <p>where each stratum \\(k\\) has its own baseline hazard \\(h_{0k}(t)\\) but shares the same
                        regression coefficient \\(\\beta\\). The stratified log-rank statistic evaluates the partial
                        likelihood score at \\(\\beta = 0\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 14.3 (Multi-Center Trial)</div>
                    <div class="env-body">
                        <p>A two-arm trial is conducted at 3 hospitals. Results within each stratum:</p>
                        <table style="width:100%; border-collapse: collapse; margin: 8px 0;">
                            <thead>
                                <tr style="border-bottom: 2px solid #30363d;">
                                    <th style="padding:6px; color:#c9d1d9;">Hospital</th>
                                    <th style="padding:6px; color:#c9d1d9;">\\(O_1 - E_1\\)</th>
                                    <th style="padding:6px; color:#c9d1d9;">\\(V\\)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom: 1px solid #21262d;">
                                    <td style="padding:6px; color:#c9d1d9;">A</td>
                                    <td style="padding:6px; color:#c9d1d9;">\\(-3.2\\)</td>
                                    <td style="padding:6px; color:#c9d1d9;">\\(4.1\\)</td>
                                </tr>
                                <tr style="border-bottom: 1px solid #21262d;">
                                    <td style="padding:6px; color:#c9d1d9;">B</td>
                                    <td style="padding:6px; color:#c9d1d9;">\\(-1.8\\)</td>
                                    <td style="padding:6px; color:#c9d1d9;">\\(2.5\\)</td>
                                </tr>
                                <tr style="border-bottom: 1px solid #21262d;">
                                    <td style="padding:6px; color:#c9d1d9;">C</td>
                                    <td style="padding:6px; color:#c9d1d9;">\\(-2.1\\)</td>
                                    <td style="padding:6px; color:#c9d1d9;">\\(3.0\\)</td>
                                </tr>
                            </tbody>
                        </table>

                        <p>Stratified test: \\(Z = \\frac{-3.2 + (-1.8) + (-2.1)}{\\sqrt{4.1 + 2.5 + 3.0}} = \\frac{-7.1}{\\sqrt{9.6}} = \\frac{-7.1}{3.098} = -2.291\\).</p>
                        <p>\\(\\chi^2 = 5.25\\), \\(p \\approx 0.022\\). The treatment group shows significantly fewer events than expected across all centers.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Caution: Sparse Strata</div>
                    <div class="env-body">
                        <p>When some strata have very few events, the hypergeometric variance approximation becomes
                        unreliable. As a rule of thumb, each stratum should have at least 5-10 events for the asymptotic
                        approximation to be adequate. With many sparse strata, consider collapsing adjacent strata or
                        using an exact conditional test.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch14-stratified-km"></div>
            `,
            visualizations: [
                {
                    id: 'ch14-stratified-km',
                    title: 'Stratified Kaplan-Meier Curves',
                    description: 'Visualize KM curves for two treatment groups across multiple strata. Each stratum can have its own baseline hazard, but the treatment effect (hazard ratio) is shared.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 60, originY: 360
                        });

                        var commonHR = 0.6;
                        var nStrata = 2;
                        var baseLambdas = [0.03, 0.08];
                        var stratumColors = [
                            [viz.colors.blue, viz.colors.teal],
                            [viz.colors.orange, viz.colors.red]
                        ];

                        function generateStratifiedData() {
                            var strata = [];
                            for (var k = 0; k < nStrata; k++) {
                                var g1 = [];
                                var g2 = [];
                                var nk = 30;
                                for (var i = 0; i < nk; i++) {
                                    var t1 = VizEngine.randomExponential(baseLambdas[k]);
                                    var c1 = VizEngine.randomExponential(0.015);
                                    g1.push({ time: Math.min(t1, c1), event: t1 <= c1 ? 1 : 0 });

                                    var t2 = VizEngine.randomExponential(baseLambdas[k] * commonHR);
                                    var c2 = VizEngine.randomExponential(0.015);
                                    g2.push({ time: Math.min(t2, c2), event: t2 <= c2 ? 1 : 0 });
                                }
                                strata.push({ group1: g1, group2: g2 });
                            }
                            return strata;
                        }

                        function kaplanMeier(data) {
                            var sorted = data.slice().sort(function(a, b) { return a.time - b.time; });
                            var surv = 1.0;
                            var steps = [{ time: 0, surv: 1.0 }];
                            var atRisk = sorted.length;
                            for (var i = 0; i < sorted.length; i++) {
                                if (sorted[i].event === 1) {
                                    surv *= (atRisk - 1) / atRisk;
                                    steps.push({ time: sorted[i].time, surv: surv });
                                }
                                atRisk--;
                            }
                            return steps;
                        }

                        function computeStratifiedLogRank(strata) {
                            var totalNum = 0;
                            var totalVar = 0;
                            for (var k = 0; k < strata.length; k++) {
                                var g1 = strata[k].group1;
                                var g2 = strata[k].group2;
                                var all = [];
                                for (var i = 0; i < g1.length; i++) {
                                    all.push({ time: g1[i].time, event: g1[i].event, group: 1 });
                                }
                                for (var i = 0; i < g2.length; i++) {
                                    all.push({ time: g2[i].time, event: g2[i].event, group: 2 });
                                }
                                all.sort(function(a, b) { return a.time - b.time; });

                                var eventTimes = [];
                                for (var i = 0; i < all.length; i++) {
                                    if (all[i].event === 1) {
                                        var t = all[i].time;
                                        if (eventTimes.length === 0 || eventTimes[eventTimes.length - 1] !== t) {
                                            eventTimes.push(t);
                                        }
                                    }
                                }

                                var all1 = g1.slice().sort(function(a, b) { return a.time - b.time; });
                                var all2 = g2.slice().sort(function(a, b) { return a.time - b.time; });
                                var ptr1 = 0;
                                var ptr2 = 0;

                                for (var j = 0; j < eventTimes.length; j++) {
                                    var tj = eventTimes[j];
                                    while (ptr1 < all1.length && all1[ptr1].time < tj) ptr1++;
                                    while (ptr2 < all2.length && all2[ptr2].time < tj) ptr2++;
                                    var atRisk1 = all1.length - ptr1;
                                    var atRisk2 = all2.length - ptr2;
                                    var d1j = 0;
                                    var d2j = 0;
                                    for (var i = 0; i < all.length; i++) {
                                        if (all[i].time === tj && all[i].event === 1) {
                                            if (all[i].group === 1) d1j++;
                                            else d2j++;
                                        }
                                    }
                                    var dj = d1j + d2j;
                                    var nj = atRisk1 + atRisk2;
                                    if (nj <= 1) continue;
                                    var e1j = atRisk1 * dj / nj;
                                    var vj = atRisk1 * atRisk2 * dj * (nj - dj) / (nj * nj * (nj - 1));
                                    totalNum += (d1j - e1j);
                                    totalVar += vj;
                                }
                            }
                            var Z = totalVar > 0 ? totalNum / Math.sqrt(totalVar) : 0;
                            var p = 2 * (1 - VizEngine.normalCDF(Math.abs(Z)));
                            return { Z: Z, chi2: Z * Z, p: p };
                        }

                        var currentData = generateStratifiedData();

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotLeft = 60;
                            var plotRight = 520;
                            var plotTop = 30;
                            var plotBottom = 320;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;

                            var maxTime = 0;
                            for (var k = 0; k < currentData.length; k++) {
                                for (var i = 0; i < currentData[k].group1.length; i++) {
                                    maxTime = Math.max(maxTime, currentData[k].group1[i].time);
                                }
                                for (var i = 0; i < currentData[k].group2.length; i++) {
                                    maxTime = Math.max(maxTime, currentData[k].group2[i].time);
                                }
                            }
                            maxTime = Math.min(maxTime, 120);

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var i = 0; i <= 10; i++) {
                                var x = plotLeft + plotW * i / 10;
                                ctx.beginPath(); ctx.moveTo(x, plotTop); ctx.lineTo(x, plotBottom); ctx.stroke();
                                var y = plotTop + plotH * i / 10;
                                ctx.beginPath(); ctx.moveTo(plotLeft, y); ctx.lineTo(plotRight, y); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 5; i++) {
                                var tVal = maxTime * i / 5;
                                ctx.fillText(tVal.toFixed(0), plotLeft + plotW * i / 5, plotBottom + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var i = 0; i <= 5; i++) {
                                var sVal = i / 5;
                                ctx.fillText(sVal.toFixed(1), plotLeft - 5, plotBottom - plotH * i / 5);
                            }

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Time', (plotLeft + plotRight) / 2, plotBottom + 22);

                            function drawKM(steps, color, dashed) {
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2;
                                if (dashed) ctx.setLineDash([6, 4]);
                                else ctx.setLineDash([]);
                                ctx.beginPath();
                                for (var i = 0; i < steps.length; i++) {
                                    var x = plotLeft + (steps[i].time / maxTime) * plotW;
                                    var y = plotBottom - steps[i].surv * plotH;
                                    if (i === 0) {
                                        ctx.moveTo(x, y);
                                    } else {
                                        var prevY = plotBottom - steps[i - 1].surv * plotH;
                                        ctx.lineTo(x, prevY);
                                        ctx.lineTo(x, y);
                                    }
                                }
                                if (steps.length > 0) {
                                    ctx.lineTo(plotRight, plotBottom - steps[steps.length - 1].surv * plotH);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            var labels = ['Low risk', 'High risk'];
                            for (var k = 0; k < nStrata; k++) {
                                var km1 = kaplanMeier(currentData[k].group1);
                                var km2 = kaplanMeier(currentData[k].group2);
                                drawKM(km1, stratumColors[k][0], false);
                                drawKM(km2, stratumColors[k][1], true);
                            }

                            // Legend
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var ly = plotTop + 8;
                            for (var k = 0; k < nStrata; k++) {
                                ctx.fillStyle = stratumColors[k][0];
                                ctx.fillRect(plotLeft + 10, ly, 16, 3);
                                ctx.fillText(labels[k] + ' - Ctrl', plotLeft + 30, ly + 4);
                                ly += 16;
                                ctx.fillStyle = stratumColors[k][1];
                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = stratumColors[k][1];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(plotLeft + 10, ly);
                                ctx.lineTo(plotLeft + 26, ly);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = stratumColors[k][1];
                                ctx.fillText(labels[k] + ' - Trt', plotLeft + 30, ly + 4);
                                ly += 16;
                            }

                            // Test results
                            var lr = computeStratifiedLogRank(currentData);
                            ctx.fillStyle = 'rgba(20, 20, 50, 0.85)';
                            ctx.fillRect(plotRight - 220, plotTop + 5, 210, 55);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(plotRight - 220, plotTop + 5, 210, 55);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Stratified Log-Rank Test', plotRight - 210, plotTop + 22);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Z = ' + lr.Z.toFixed(3) + '  chi2 = ' + lr.chi2.toFixed(3), plotRight - 210, plotTop + 38);
                            var pColor = lr.p < 0.05 ? viz.colors.red : viz.colors.green;
                            ctx.fillStyle = pColor;
                            ctx.fillText('p = ' + (lr.p < 0.001 ? '< 0.001' : lr.p.toFixed(3)), plotRight - 210, plotTop + 54);
                        }

                        VizEngine.createSlider(controls, 'Hazard Ratio', 0.2, 2.0, commonHR, 0.1, function(val) {
                            commonHR = val;
                            currentData = generateStratifiedData();
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Sample', function() {
                            currentData = generateStratifiedData();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a stratified log-rank test with 3 strata, the observed-minus-expected values and variances are: stratum 1: \\(O_1 - E_1 = -2.5, V = 3.2\\); stratum 2: \\(O_1 - E_1 = -0.8, V = 1.5\\); stratum 3: \\(O_1 - E_1 = -1.9, V = 2.8\\). Compute the stratified test statistic and determine the p-value.',
                    hint: 'Sum the numerators, sum the variances, then form \\(Z = \\text{sum of numerators} / \\sqrt{\\text{sum of variances}}\\).',
                    solution: 'Total observed-minus-expected: \\(-2.5 + (-0.8) + (-1.9) = -5.2\\).<br>Total variance: \\(3.2 + 1.5 + 2.8 = 7.5\\).<br><br>\\[Z_{\\text{strat}} = \\frac{-5.2}{\\sqrt{7.5}} = \\frac{-5.2}{2.739} = -1.898\\]<br>\\[\\chi^2 = (-1.898)^2 = 3.60\\]<br>\\[p = P(\\chi^2_1 > 3.60) \\approx 0.058\\]<br>This is marginally non-significant at the 0.05 level. The treatment shows a trend toward fewer events than expected, but the evidence is not quite strong enough to reject \\(H_0\\) at the conventional 5% level.'
                },
                {
                    question: 'Explain why a stratified log-rank test is preferred over an unstratified test when baseline hazards differ substantially across strata, even if the treatment effect is consistent. What can go wrong with the unstratified approach?',
                    hint: 'Think about Simpson\'s paradox in the survival analysis context. What happens when a confounding variable is associated with both treatment assignment and baseline risk?',
                    solution: 'When baseline hazards differ substantially across strata and the strata composition differs between treatment groups (e.g., due to an imbalance in randomization or observational data), the unstratified log-rank test can be misleading due to a survival-analysis analogue of Simpson\'s paradox.<br><br>Consider two centers: Center A has very sick patients (high baseline hazard) and Center B has relatively healthy patients (low baseline hazard). If the treatment group happens to have more patients from Center A, the unstratified comparison will see more events in the treatment group simply because its patients are sicker, not because the treatment is harmful.<br><br>The stratified test avoids this by making comparisons only within each center. Each stratum contributes \\(O_{1k} - E_{1k}\\), where the expectation is computed using only the risk set within that stratum. This "adjusts" for the confounding effect of the stratification variable.<br><br>Formally, the unstratified test is optimal for detecting \\(h_1(t) = e^\\beta h_2(t)\\) where \\(h_2\\) is the common baseline hazard. If in reality there is no common baseline hazard (it varies by stratum), the unstratified test is misspecified and can have reduced power or even test the wrong hypothesis.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Comparing Multiple Groups
        // ============================================================
        {
            id: 'ch14-sec04',
            title: 'Comparing Multiple Groups',
            content: `
                <h2>Comparing Multiple Groups</h2>

                <div class="env-block intuition">
                    <div class="env-title">Beyond Two Groups</div>
                    <div class="env-body">
                        <p>Many studies compare more than two groups: multiple treatment arms, dose levels, or disease
                        subtypes. The log-rank test generalizes naturally to the \\(K\\)-group case, producing a single
                        omnibus test of whether all groups share the same survival function. This is the survival-analysis
                        analogue of the one-way ANOVA F-test.</p>
                    </div>
                </div>

                <h3>The K-Sample Log-Rank Test</h3>

                <p>With \\(K\\) groups, let \\(d_{gj}\\) and \\(n_{gj}\\) denote the events and risk set for group
                \\(g\\) at event time \\(t_j\\). Under \\(H_0: S_1 = S_2 = \\cdots = S_K\\), the expected events
                in group \\(g\\) at time \\(t_j\\) are \\(e_{gj} = n_{gj} d_j / n_j\\).</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 14.5 (K-Sample Log-Rank Test)</div>
                    <div class="env-body">
                        <p>Define the vector of group-specific observed-minus-expected counts (dropping the last group
                        for identifiability):</p>
                        \\[
                            U_g = \\sum_{j=1}^{D} (d_{gj} - e_{gj}), \\quad g = 1, \\ldots, K-1
                        \\]
                        <p>and the variance-covariance matrix \\(\\Sigma\\) with entries:</p>
                        \\[
                            \\Sigma_{gh} = \\sum_{j=1}^{D} \\frac{d_j(n_j - d_j)}{n_j^2(n_j - 1)}
                            \\begin{cases}
                                n_{gj}(n_j - n_{gj}) & \\text{if } g = h \\\\
                                -n_{gj} \\, n_{hj} & \\text{if } g \\neq h
                            \\end{cases}
                        \\]
                        <p>The test statistic is:</p>
                        \\[
                            \\chi^2 = \\mathbf{U}^\\top \\Sigma^{-1} \\mathbf{U} \\xrightarrow{d} \\chi^2_{K-1}
                        \\]
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Why K-1?)</div>
                    <div class="env-body">
                        <p>Since \\(\\sum_{g=1}^K U_g = 0\\) (the total observed always equals the total expected), the
                        vector \\(\\mathbf{U}\\) lies in a \\((K-1)\\)-dimensional subspace. The full \\(K \\times K\\)
                        covariance matrix is singular, so we drop one group and work with the \\((K-1) \\times (K-1)\\)
                        submatrix, which has rank \\(K-1\\). The resulting chi-squared statistic does not depend on which
                        group is dropped.</p>
                    </div>
                </div>

                <h3>Post-Hoc Pairwise Comparisons</h3>

                <p>When the omnibus test rejects \\(H_0\\), we typically want to know <em>which</em> groups differ.
                This requires pairwise log-rank tests with a multiplicity correction.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 14.6 (Adjusted Pairwise Comparisons)</div>
                    <div class="env-body">
                        <p>With \\(K\\) groups, there are \\(\\binom{K}{2}\\) pairwise comparisons. Common adjustment methods:</p>
                        <ul>
                            <li><strong>Bonferroni:</strong> reject the \\(i\\)-th pairwise test if \\(p_i < \\alpha / \\binom{K}{2}\\).</li>
                            <li><strong>Holm (step-down):</strong> order p-values \\(p_{(1)} \\leq \\cdots \\leq p_{(m)}\\)
                            where \\(m = \\binom{K}{2}\\). Reject \\(H_{(i)}\\) if \\(p_{(i)} < \\alpha / (m - i + 1)\\)
                            for the first time it fails.</li>
                            <li><strong>Tukey-type:</strong> based on the joint asymptotic distribution of the pairwise
                            test statistics, though this is less common in survival analysis.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 14.4 (Three-Arm Clinical Trial)</div>
                    <div class="env-body">
                        <p>A trial compares placebo, low-dose, and high-dose treatment. The omnibus log-rank test
                        gives \\(\\chi^2 = 9.83\\) with 2 df (\\(p = 0.0073\\)), so we reject \\(H_0\\).</p>

                        <p>Pairwise comparisons (3 tests):</p>
                        <ul>
                            <li>Placebo vs. Low: \\(p = 0.12\\)</li>
                            <li>Placebo vs. High: \\(p = 0.002\\)</li>
                            <li>Low vs. High: \\(p = 0.08\\)</li>
                        </ul>

                        <p>With Bonferroni correction (\\(\\alpha / 3 = 0.0167\\)), only Placebo vs. High is significant.
                        With Holm correction: ordered p-values are \\(0.002, 0.08, 0.12\\); thresholds are
                        \\(0.05/3 = 0.0167, 0.05/2 = 0.025, 0.05/1 = 0.05\\). Only \\(0.002 < 0.0167\\) passes, so
                        again only Placebo vs. High is significant.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 14.2 (K-Sample Weighted Log-Rank Tests)</div>
                    <div class="env-body">
                        <p>The \\(K\\)-sample extension of weighted log-rank tests follows the same pattern: replace
                        \\(d_{gj} - e_{gj}\\) by \\(w_j(d_{gj} - e_{gj})\\) and adjust the covariance matrix
                        accordingly. All weight choices from Section 2 (Gehan, Peto, Fleming-Harrington) extend
                        naturally to the multi-group case with the same asymptotic \\(\\chi^2_{K-1}\\) distribution
                        under \\(H_0\\).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a study with \\(K = 4\\) treatment groups, the omnibus log-rank test yields \\(\\chi^2 = 12.7\\) with 3 degrees of freedom. (a) Compute the p-value. (b) How many pairwise comparisons are there? (c) What is the Bonferroni-adjusted significance threshold for each pairwise test if the family-wise error rate is controlled at \\(\\alpha = 0.05\\)?',
                    hint: 'Recall \\(\\binom{4}{2} = 6\\) and the Bonferroni threshold is \\(\\alpha / m\\).',
                    solution: '(a) \\(p = P(\\chi^2_3 > 12.7) \\approx 0.0053\\). Since the 0.01 critical value for \\(\\chi^2_3\\) is 11.34, we have strong evidence against equal survival across all four groups.<br><br>(b) There are \\(\\binom{4}{2} = 6\\) pairwise comparisons: (1 vs 2), (1 vs 3), (1 vs 4), (2 vs 3), (2 vs 4), (3 vs 4).<br><br>(c) The Bonferroni-adjusted threshold is \\(\\alpha / 6 = 0.05 / 6 \\approx 0.00833\\). Only pairwise tests with \\(p < 0.00833\\) would be declared significant. This is conservative (the Holm procedure would be uniformly more powerful while still controlling the family-wise error rate at 0.05).'
                },
                {
                    question: 'Prove that the sum \\(\\sum_{g=1}^K U_g = 0\\), where \\(U_g = \\sum_j (d_{gj} - e_{gj})\\). Why does this imply the full \\(K \\times K\\) covariance matrix is singular?',
                    hint: 'Use the fact that \\(\\sum_g d_{gj} = d_j\\) and \\(\\sum_g e_{gj} = d_j\\).',
                    solution: 'At each event time \\(t_j\\), the total events across all groups sum to the total:<br>\\[\\sum_{g=1}^K d_{gj} = d_j\\]<br>Similarly, the expected events sum to:<br>\\[\\sum_{g=1}^K e_{gj} = \\sum_{g=1}^K \\frac{n_{gj} d_j}{n_j} = \\frac{d_j}{n_j} \\sum_{g=1}^K n_{gj} = \\frac{d_j}{n_j} \\cdot n_j = d_j\\]<br>Therefore:<br>\\[\\sum_{g=1}^K U_g = \\sum_{g=1}^K \\sum_j (d_{gj} - e_{gj}) = \\sum_j \\sum_{g=1}^K (d_{gj} - e_{gj}) = \\sum_j (d_j - d_j) = 0\\]<br><br>The constraint \\(\\sum_g U_g = 0\\) means the vector \\(\\mathbf{U} = (U_1, \\ldots, U_K)^\\top\\) lies in a \\((K-1)\\)-dimensional hyperplane. For the covariance matrix \\(\\Sigma\\), this means \\(\\Sigma \\mathbf{1} = \\mathbf{0}\\) (the all-ones vector is in the null space), so \\(\\text{rank}(\\Sigma) \\leq K - 1\\). The matrix is therefore singular. To form the test statistic, we drop one component and invert the resulting \\((K-1) \\times (K-1)\\) submatrix, which is nondegenerate.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Tests for Trend
        // ============================================================
        {
            id: 'ch14-sec05',
            title: 'Tests for Trend',
            content: `
                <h2>Tests for Trend</h2>

                <div class="env-block intuition">
                    <div class="env-title">Ordered Alternatives</div>
                    <div class="env-body">
                        <p>When groups have a natural ordering (e.g., dose levels, disease stages, socioeconomic
                        categories), we often want to test not just whether survival differs among groups, but whether
                        it changes <em>monotonically</em> with the ordering. A test for trend is more powerful than
                        the omnibus \\(K\\)-sample test when the true alternative has this monotone structure, because
                        it uses information about the ordering.</p>
                    </div>
                </div>

                <h3>The Log-Rank Test for Trend</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 14.7 (Log-Rank Trend Test)</div>
                    <div class="env-body">
                        <p>Assign numeric scores \\(c_1 < c_2 < \\cdots < c_K\\) to the \\(K\\) ordered groups. The
                        log-rank test for trend uses a single degree-of-freedom statistic:</p>
                        \\[
                            Z_{\\text{trend}} = \\frac{\\sum_{g=1}^{K} c_g \\, U_g}{\\sqrt{\\sum_{g,h=1}^{K} c_g \\, c_h \\, \\Sigma_{gh}}}
                        \\]
                        <p>where \\(U_g = \\sum_j (d_{gj} - e_{gj})\\) and \\(\\Sigma_{gh}\\) are the log-rank components.
                        Under \\(H_0\\), \\(Z_{\\text{trend}}^2 \\sim \\chi^2_1\\) asymptotically.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Choice of Scores)</div>
                    <div class="env-body">
                        <p>Common choices for the scores \\(c_g\\):</p>
                        <ul>
                            <li><strong>Integer scores:</strong> \\(c_g = g\\) (i.e., 1, 2, 3, ...). This tests for a
                            linear trend in group number.</li>
                            <li><strong>Dose levels:</strong> \\(c_g = \\text{actual dose}\\) (e.g., 0, 10, 50, 100 mg).
                            This tests for a linear dose-response relationship.</li>
                            <li><strong>Log-dose:</strong> \\(c_g = \\log(\\text{dose}_g)\\) if the dose-response is
                            expected to be linear on the log scale.</li>
                            <li><strong>Equally spaced:</strong> \\(c_g = g - (K+1)/2\\), centering the scores.</li>
                        </ul>
                        <p>The test is sensitive to the choice of scores; different scores test different forms of the
                        dose-response relationship. When in doubt, equally spaced integer scores provide a reasonable
                        default.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 14.4 (Relationship to Cox Model)</div>
                    <div class="env-body">
                        <p>The log-rank trend test with scores \\(c_g\\) is equivalent to the score test for the Cox
                        model \\(h(t|g) = h_0(t) \\exp(\\beta \\cdot c_g)\\) at \\(\\beta = 0\\). This means:</p>
                        <ol>
                            <li>The trend test assumes a <strong>log-linear</strong> relationship between the group
                            score and the log-hazard.</li>
                            <li>It has 1 degree of freedom (versus \\(K-1\\) for the omnibus test), giving it more
                            power when the trend assumption holds.</li>
                            <li>It can miss non-monotone alternatives (e.g., quadratic dose-response).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 14.5 (Dose-Response Study)</div>
                    <div class="env-body">
                        <p>A study of four dose levels (0, 25, 50, 100 mg) yields \\(U_g\\) values of
                        \\(+4.2, +1.1, -1.8, -3.5\\) (positive means more events than expected, i.e., worse survival).
                        Using scores \\(c_g = (0, 25, 50, 100)\\):</p>

                        \\[
                            \\sum c_g U_g = 0(4.2) + 25(1.1) + 50(-1.8) + 100(-3.5) = 0 + 27.5 - 90 - 350 = -412.5
                        \\]

                        <p>The negative value indicates that higher doses are associated with fewer-than-expected events
                        (better survival), consistent with a beneficial dose-response. To complete the test, one would
                        compute the denominator from the covariance matrix and compare \\(Z^2_{\\text{trend}}\\) to
                        \\(\\chi^2_1\\).</p>
                    </div>
                </div>

                <h3>Decomposition of the Omnibus Test</h3>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 14.3 (Trend + Departure Decomposition)</div>
                    <div class="env-body">
                        <p>The omnibus \\(K\\)-sample log-rank statistic (\\(K-1\\) df) can be decomposed into:</p>
                        \\[
                            \\chi^2_{K-1} = \\chi^2_{\\text{trend}} + \\chi^2_{\\text{departure}}
                        \\]
                        <p>where \\(\\chi^2_{\\text{trend}}\\) has 1 df and \\(\\chi^2_{\\text{departure}}\\) has
                        \\(K-2\\) df. The departure component tests whether the data deviate from the assumed trend
                        pattern. If \\(\\chi^2_{\\text{departure}}\\) is large, the simple trend model is inadequate.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch14-trend-test"></div>
            `,
            visualizations: [
                {
                    id: 'ch14-trend-test',
                    title: 'Ordered Group Survival Curves with Trend Test',
                    description: 'Visualize survival curves for ordered dose groups. Adjust the dose-response slope to see how the trend test statistic changes. When there is a true dose-response, the 1-df trend test is more powerful than the omnibus test.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 60, originY: 360
                        });

                        var slopeParam = 0.0;
                        var K = 4;
                        var doses = [0, 25, 50, 100];
                        var groupColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.red];
                        var nPerGroup = 30;

                        function generateData() {
                            var groups = [];
                            var baseLambda = 0.04;
                            for (var g = 0; g < K; g++) {
                                var lambda = baseLambda * Math.exp(slopeParam * doses[g] / 100);
                                var data = [];
                                for (var i = 0; i < nPerGroup; i++) {
                                    var t = VizEngine.randomExponential(lambda);
                                    var c = VizEngine.randomExponential(0.015);
                                    data.push({ time: Math.min(t, c), event: t <= c ? 1 : 0 });
                                }
                                groups.push(data);
                            }
                            return groups;
                        }

                        function kaplanMeier(data) {
                            var sorted = data.slice().sort(function(a, b) { return a.time - b.time; });
                            var surv = 1.0;
                            var steps = [{ time: 0, surv: 1.0 }];
                            var atRisk = sorted.length;
                            for (var i = 0; i < sorted.length; i++) {
                                if (sorted[i].event === 1) {
                                    surv *= (atRisk - 1) / atRisk;
                                    steps.push({ time: sorted[i].time, surv: surv });
                                }
                                atRisk--;
                            }
                            return steps;
                        }

                        function computeTrendTest(groups) {
                            // Pool all data
                            var all = [];
                            for (var g = 0; g < groups.length; g++) {
                                for (var i = 0; i < groups[g].length; i++) {
                                    all.push({ time: groups[g][i].time, event: groups[g][i].event, group: g });
                                }
                            }
                            all.sort(function(a, b) { return a.time - b.time; });

                            var eventTimes = [];
                            for (var i = 0; i < all.length; i++) {
                                if (all[i].event === 1) {
                                    var t = all[i].time;
                                    if (eventTimes.length === 0 || eventTimes[eventTimes.length - 1] !== t) {
                                        eventTimes.push(t);
                                    }
                                }
                            }

                            // Build sorted arrays per group
                            var sortedGroups = [];
                            var ptrs = [];
                            for (var g = 0; g < K; g++) {
                                sortedGroups.push(groups[g].slice().sort(function(a, b) { return a.time - b.time; }));
                                ptrs.push(0);
                            }

                            var U = [];
                            for (var g = 0; g < K; g++) U.push(0);

                            // For the variance, accumulate sum of c_g * U_g and variance
                            var trendNum = 0;
                            var trendVar = 0;

                            for (var j = 0; j < eventTimes.length; j++) {
                                var tj = eventTimes[j];
                                var ngs = [];
                                var nTotal = 0;
                                for (var g = 0; g < K; g++) {
                                    while (ptrs[g] < sortedGroups[g].length && sortedGroups[g][ptrs[g]].time < tj) {
                                        ptrs[g]++;
                                    }
                                    ngs.push(sortedGroups[g].length - ptrs[g]);
                                    nTotal += sortedGroups[g].length - ptrs[g];
                                }

                                var dgs = [];
                                var dTotal = 0;
                                for (var g = 0; g < K; g++) {
                                    var d = 0;
                                    for (var i = 0; i < all.length; i++) {
                                        if (all[i].time === tj && all[i].event === 1 && all[i].group === g) d++;
                                    }
                                    dgs.push(d);
                                    dTotal += d;
                                }

                                if (nTotal <= 1) continue;

                                for (var g = 0; g < K; g++) {
                                    var e_gj = ngs[g] * dTotal / nTotal;
                                    U[g] += (dgs[g] - e_gj);
                                }

                                // Trend contribution at this time point
                                var cBar = 0;
                                for (var g = 0; g < K; g++) {
                                    cBar += doses[g] * ngs[g] / nTotal;
                                }
                                var cNum = 0;
                                for (var g = 0; g < K; g++) {
                                    cNum += doses[g] * (dgs[g] - ngs[g] * dTotal / nTotal);
                                }
                                trendNum += cNum;

                                // Variance contribution
                                var cSqBar = 0;
                                for (var g = 0; g < K; g++) {
                                    cSqBar += doses[g] * doses[g] * ngs[g] / nTotal;
                                }
                                var vContrib = (cSqBar - cBar * cBar) * dTotal * (nTotal - dTotal) / (nTotal * (nTotal - 1));
                                trendVar += vContrib;
                            }

                            var Ztrend = trendVar > 0 ? trendNum / Math.sqrt(trendVar) : 0;
                            var pTrend = 2 * (1 - VizEngine.normalCDF(Math.abs(Ztrend)));

                            // Omnibus: use U values to compute a simple version
                            var omnibusNum = 0;
                            var omnibusVar = 0;
                            for (var g = 0; g < K - 1; g++) {
                                omnibusNum += U[g] * U[g];
                            }

                            return {
                                Ztrend: Ztrend,
                                chi2trend: Ztrend * Ztrend,
                                pTrend: pTrend,
                                U: U
                            };
                        }

                        var currentData = generateData();

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotLeft = 60;
                            var plotRight = 520;
                            var plotTop = 30;
                            var plotBottom = 320;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;

                            var maxTime = 0;
                            for (var g = 0; g < K; g++) {
                                for (var i = 0; i < currentData[g].length; i++) {
                                    maxTime = Math.max(maxTime, currentData[g][i].time);
                                }
                            }
                            maxTime = Math.min(maxTime, 120);

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var i = 0; i <= 10; i++) {
                                var x = plotLeft + plotW * i / 10;
                                ctx.beginPath(); ctx.moveTo(x, plotTop); ctx.lineTo(x, plotBottom); ctx.stroke();
                                var y = plotTop + plotH * i / 10;
                                ctx.beginPath(); ctx.moveTo(plotLeft, y); ctx.lineTo(plotRight, y); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 5; i++) {
                                var tVal = maxTime * i / 5;
                                ctx.fillText(tVal.toFixed(0), plotLeft + plotW * i / 5, plotBottom + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var i = 0; i <= 5; i++) {
                                var sVal = i / 5;
                                ctx.fillText(sVal.toFixed(1), plotLeft - 5, plotBottom - plotH * i / 5);
                            }

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Time', (plotLeft + plotRight) / 2, plotBottom + 22);

                            // Draw KM curves for each group
                            for (var g = 0; g < K; g++) {
                                var km = kaplanMeier(currentData[g]);
                                ctx.strokeStyle = groupColors[g];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i < km.length; i++) {
                                    var x = plotLeft + (km[i].time / maxTime) * plotW;
                                    var y = plotBottom - km[i].surv * plotH;
                                    if (i === 0) {
                                        ctx.moveTo(x, y);
                                    } else {
                                        var prevY = plotBottom - km[i - 1].surv * plotH;
                                        ctx.lineTo(x, prevY);
                                        ctx.lineTo(x, y);
                                    }
                                }
                                if (km.length > 0) {
                                    ctx.lineTo(plotRight, plotBottom - km[km.length - 1].surv * plotH);
                                }
                                ctx.stroke();
                            }

                            // Legend
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var ly = plotTop + 8;
                            for (var g = 0; g < K; g++) {
                                ctx.fillStyle = groupColors[g];
                                ctx.fillRect(plotLeft + 10, ly, 16, 3);
                                ctx.fillText(doses[g] + ' mg', plotLeft + 30, ly + 4);
                                ly += 15;
                            }

                            // Trend test
                            var result = computeTrendTest(currentData);
                            ctx.fillStyle = 'rgba(20, 20, 50, 0.85)';
                            ctx.fillRect(plotRight - 210, plotTop + 5, 200, 55);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(plotRight - 210, plotTop + 5, 200, 55);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Log-Rank Trend Test', plotRight - 200, plotTop + 22);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Z = ' + result.Ztrend.toFixed(3) + '  chi2 = ' + result.chi2trend.toFixed(3), plotRight - 200, plotTop + 38);
                            var pColor = result.pTrend < 0.05 ? viz.colors.red : viz.colors.green;
                            ctx.fillStyle = pColor;
                            ctx.fillText('p = ' + (result.pTrend < 0.001 ? '< 0.001' : result.pTrend.toFixed(3)), plotRight - 200, plotTop + 54);
                        }

                        VizEngine.createSlider(controls, 'Dose-Response Slope', -2.0, 2.0, slopeParam, 0.1, function(val) {
                            slopeParam = val;
                            currentData = generateData();
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Sample', function() {
                            currentData = generateData();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A dose-finding study has 5 dose groups (0, 10, 20, 50, 100 mg). The log-rank \\(U_g\\) values are \\(+6.3, +2.1, -0.5, -3.4, -4.5\\). (a) Compute the numerator of the trend test statistic using the actual dose levels as scores. (b) Would equally spaced integer scores (1, 2, 3, 4, 5) give a different numerator? Interpret the difference.',
                    hint: 'The numerator is \\(\\sum_g c_g U_g\\). Different scores assign different importance to the group differences.',
                    solution: '(a) With actual doses \\(c = (0, 10, 20, 50, 100)\\):<br>\\[\\sum c_g U_g = 0(6.3) + 10(2.1) + 20(-0.5) + 50(-3.4) + 100(-4.5)\\]<br>\\[= 0 + 21 - 10 - 170 - 450 = -609\\]<br><br>(b) With integer scores \\(c = (1, 2, 3, 4, 5)\\):<br>\\[\\sum c_g U_g = 1(6.3) + 2(2.1) + 3(-0.5) + 4(-3.4) + 5(-4.5)\\]<br>\\[= 6.3 + 4.2 - 1.5 - 13.6 - 22.5 = -27.1\\]<br><br>The magnitudes differ substantially. With actual dose levels, the 100 mg group receives 10 times the weight of the 10 mg group, heavily emphasizing the high-dose finding. With integer scores, each step between adjacent groups is equally weighted. The actual dose scores assume a linear relationship between dose and log-hazard, while integer scores assume the biological effect is equally spaced regardless of dose increment. If the dose-response curve is expected to be linear in dose, use actual doses; if it is expected to be concave (diminishing returns), integer or log-dose scores may be more appropriate.'
                },
                {
                    question: 'Show that the trend test statistic can be written as a linear contrast of the \\(K\\)-sample log-rank vector. Under what conditions does the trend test have substantially more power than the omnibus test?',
                    hint: 'A linear contrast is \\(\\mathbf{c}^\\top \\mathbf{U}\\) for a fixed score vector \\(\\mathbf{c}\\). Compare 1 df versus \\(K - 1\\) df.',
                    solution: 'Let \\(\\mathbf{c} = (c_1, \\ldots, c_K)^\\top\\) be the score vector and \\(\\mathbf{U} = (U_1, \\ldots, U_K)^\\top\\) the vector of observed-minus-expected. The trend statistic is:<br>\\[Z_{\\text{trend}} = \\frac{\\mathbf{c}^\\top \\mathbf{U}}{\\sqrt{\\mathbf{c}^\\top \\Sigma \\mathbf{c}}}\\]<br>This is a scalar linear contrast of the \\(K\\)-dimensional vector \\(\\mathbf{U}\\), projected onto the direction \\(\\mathbf{c}\\).<br><br>The omnibus test uses the full quadratic form \\(\\mathbf{U}^\\top \\Sigma^{-1} \\mathbf{U} \\sim \\chi^2_{K-1}\\), which spreads its power across all \\(K-1\\) dimensions. The trend test concentrates all power into the single direction \\(\\mathbf{c}\\), yielding a \\(\\chi^2_1\\) statistic.<br><br>The trend test has substantially more power when:<br>1. The true alternative is indeed monotonic and approximately linear in the scores \\(c_g\\).<br>2. \\(K\\) is large, so the omnibus test wastes many degrees of freedom on non-monotone departures that do not exist.<br>3. Sample sizes are small, where concentrating the test onto 1 df preserves power.<br><br>The trend test can lose power relative to the omnibus test when the relationship is non-monotone (e.g., U-shaped dose-response) or when the true hazard ratios do not follow the assumed score pattern.'
                }
            ]
        },

        // ============================================================
        // SECTION 6: Power and Sample Size for Survival Studies
        // ============================================================
        {
            id: 'ch14-sec06',
            title: 'Power and Sample Size',
            content: `
                <h2>Power and Sample Size for Survival Studies</h2>

                <div class="env-block intuition">
                    <div class="env-title">Planning a Survival Study</div>
                    <div class="env-body">
                        <p>Before conducting a survival study, one must determine the sample size needed to detect a
                        clinically meaningful difference in survival. Unlike standard two-sample tests, survival studies
                        are driven by the <strong>number of events</strong> rather than the number of subjects. This is
                        because the information content of a survival study depends on how many events are observed, not
                        merely how many patients are enrolled. Censored observations contribute less information.</p>
                    </div>
                </div>

                <h3>The Fundamental Insight: Events Drive Power</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 14.5 (Schoenfeld's Formula)</div>
                    <div class="env-body">
                        <p>For a two-group comparison using the log-rank test under proportional hazards with hazard
                        ratio \\(\\Delta = h_1(t)/h_2(t)\\), the total number of events \\(D\\) required to achieve
                        power \\(1 - \\beta\\) at significance level \\(\\alpha\\) (two-sided) is approximately:</p>
                        \\[
                            D = \\frac{(z_{\\alpha/2} + z_\\beta)^2}{p_1 \\, p_2 \\, (\\log \\Delta)^2}
                        \\]
                        <p>where \\(p_1\\) and \\(p_2\\) are the proportions of subjects in groups 1 and 2
                        (\\(p_1 + p_2 = 1\\)), and \\(z_q\\) denotes the \\(q\\)-th upper quantile of the standard
                        normal distribution.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Derivation Sketch</div>
                    <div class="env-body">
                        <p>Under proportional hazards, the log-rank statistic \\(Z\\) is approximately normal. Under
                        \\(H_0\\), \\(Z \\sim N(0, 1)\\). Under the alternative with hazard ratio \\(\\Delta\\), the
                        mean of \\(Z\\) is approximately:</p>
                        \\[
                            \\mu_Z \\approx \\log(\\Delta) \\cdot \\sqrt{D \\cdot p_1 \\cdot p_2}
                        \\]
                        <p>Power is \\(P(|Z| > z_{\\alpha/2} \\mid \\Delta)\\). For a one-sided shift, this requires
                        \\(\\mu_Z = z_{\\alpha/2} + z_\\beta\\). Solving for \\(D\\) yields Schoenfeld's formula.</p>
                    <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 14.6 (Sample Size Calculation)</div>
                    <div class="env-body">
                        <p>A trial aims to detect a hazard ratio of \\(\\Delta = 0.7\\) (30% reduction in hazard)
                        with 80% power at the 5% two-sided significance level, with equal allocation (\\(p_1 = p_2 = 0.5\\)).</p>

                        <p>Using Schoenfeld's formula:</p>
                        \\[
                            D = \\frac{(1.96 + 0.842)^2}{0.5 \\times 0.5 \\times (\\log 0.7)^2}
                            = \\frac{(2.802)^2}{0.25 \\times (0.3567)^2}
                            = \\frac{7.851}{0.25 \\times 0.1272}
                            = \\frac{7.851}{0.03181}
                            \\approx 247
                        \\]

                        <p>We need approximately 247 events. If we expect an overall event rate of 60% during the study,
                        the total enrollment needed is \\(247 / 0.60 \\approx 412\\) subjects (206 per group).</p>
                    </div>
                </div>

                <h3>Accounting for Censoring and Accrual</h3>

                <p>The total sample size \\(N\\) relates to the required events \\(D\\) through the expected probability
                of observing an event:</p>
                \\[
                    N = \\frac{D}{1 - \\bar{S}(T)}
                \\]
                <p>where \\(\\bar{S}(T)\\) is the average probability of being event-free at the end of the study,
                accounting for the mixture of the two groups' survival functions and the accrual pattern.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 14.8 (Lachin-Foulkes Method)</div>
                    <div class="env-body">
                        <p>A more refined approach by Lachin and Foulkes (1986) accounts for:</p>
                        <ul>
                            <li><strong>Accrual period</strong> \\(T_a\\): uniform enrollment over \\([0, T_a]\\)</li>
                            <li><strong>Follow-up period</strong> \\(T_f\\): additional follow-up after last enrollment</li>
                            <li><strong>Total study duration</strong> \\(T = T_a + T_f\\)</li>
                            <li><strong>Group-specific hazards</strong> \\(\\lambda_1, \\lambda_2\\)</li>
                            <li><strong>Loss-to-follow-up rate</strong> \\(\\eta\\)</li>
                        </ul>
                        <p>Under exponential survival and uniform accrual, the probability of event in group \\(g\\) is:</p>
                        \\[
                            \\pi_g = 1 - \\frac{e^{-(\\lambda_g + \\eta) T_f} - e^{-(\\lambda_g + \\eta)(T_a + T_f)}}{(\\lambda_g + \\eta) T_a}
                        \\]
                    </div>
                </div>

                <h3>Practical Considerations</h3>

                <div class="env-block remark">
                    <div class="env-title">Remark (Key Design Decisions)</div>
                    <div class="env-body">
                        <ul>
                            <li><strong>Equal vs. unequal allocation:</strong> Equal allocation (\\(p_1 = p_2 = 0.5\\))
                            minimizes the required number of events. Unequal allocation (e.g., 2:1) may be used for
                            ethical reasons but requires more events.</li>
                            <li><strong>One-sided vs. two-sided:</strong> One-sided tests require fewer events but are
                            only appropriate when the direction of the effect is known a priori.</li>
                            <li><strong>Interim analyses:</strong> Group sequential designs allow early stopping for
                            efficacy or futility but require inflating the sample size by 10-20% to maintain overall power
                            (due to alpha spending).</li>
                            <li><strong>Non-proportional hazards:</strong> Schoenfeld's formula assumes proportional hazards.
                            Under delayed effects or crossing hazards, simulation-based power calculations are needed.</li>
                            <li><strong>Drop-in/drop-out:</strong> If patients cross over between arms, the effective hazard
                            ratio is diluted, requiring more events to detect.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 14.7 (Effect of Allocation Ratio)</div>
                    <div class="env-body">
                        <p>Compare the events needed to detect \\(\\Delta = 0.65\\) with 90% power at \\(\\alpha = 0.05\\)
                        (two-sided) under equal and 2:1 allocation:</p>

                        <p><strong>Equal (1:1):</strong> \\(p_1 = p_2 = 0.5\\)</p>
                        \\[D = \\frac{(1.96 + 1.282)^2}{0.25 \\times (\\log 0.65)^2} = \\frac{10.51}{0.25 \\times 0.1857} = \\frac{10.51}{0.04643} \\approx 226\\]

                        <p><strong>Unequal (2:1):</strong> \\(p_1 = 2/3, p_2 = 1/3\\)</p>
                        \\[D = \\frac{10.51}{(2/9) \\times 0.1857} = \\frac{10.51}{0.04127} \\approx 255\\]

                        <p>The 2:1 allocation requires about 13% more events (255 vs. 226). The cost of unequal allocation
                        is modest, which is why 2:1 randomization is popular in practice (more patients receive the
                        experimental treatment).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Caution: Sample Size vs. Number of Events</div>
                    <div class="env-body">
                        <p>A common mistake is to conflate sample size with the number of events. A trial with 500
                        patients but only 50 events has the statistical power of a 50-event study, not a 500-patient
                        study. When planning a survival trial, always first determine the required number of events,
                        then work backwards to the enrollment needed to achieve that many events given the expected
                        event rate and follow-up time.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Using Schoenfeld\'s formula, calculate the number of events needed to detect a hazard ratio of \\(\\Delta = 0.75\\) with 90% power at \\(\\alpha = 0.05\\) (two-sided) under equal allocation. Then calculate the total enrollment needed if the expected overall event rate is 45%.',
                    hint: 'Use \\(z_{0.025} = 1.96\\), \\(z_{0.10} = 1.282\\), and \\(\\log(0.75) = -0.2877\\).',
                    solution: 'Using Schoenfeld\'s formula with \\(p_1 = p_2 = 0.5\\):<br>\\[D = \\frac{(z_{0.025} + z_{0.10})^2}{p_1 p_2 (\\log \\Delta)^2} = \\frac{(1.96 + 1.282)^2}{0.5 \\times 0.5 \\times (-0.2877)^2}\\]<br>\\[= \\frac{(3.242)^2}{0.25 \\times 0.08278} = \\frac{10.51}{0.02069} \\approx 508\\]<br><br>We need approximately 508 events. With an expected event rate of 45%:<br>\\[N = \\frac{508}{0.45} \\approx 1129 \\text{ total subjects}\\]<br>That is about 565 per group. This illustrates that detecting a modest hazard ratio (0.75) requires a large study, which is why many cancer trials recruit thousands of patients.'
                },
                {
                    question: 'Explain why equal allocation (\\(p_1 = p_2 = 0.5\\)) minimizes the number of events in Schoenfeld\'s formula. Show this by differentiating with respect to \\(p_1\\) (with \\(p_2 = 1 - p_1\\)).',
                    hint: 'The denominator contains \\(p_1 p_2 = p_1(1 - p_1)\\). To minimize \\(D\\), maximize the denominator.',
                    solution: 'The number of events is \\(D = C / [p_1(1 - p_1)]\\) where \\(C = (z_{\\alpha/2} + z_\\beta)^2 / (\\log \\Delta)^2\\) is a positive constant. To minimize \\(D\\), we maximize \\(f(p_1) = p_1(1 - p_1)\\).<br><br>Taking the derivative:<br>\\[\\frac{df}{dp_1} = 1 - 2p_1\\]<br>Setting to zero: \\(1 - 2p_1 = 0 \\implies p_1 = 0.5\\).<br><br>The second derivative is \\(f\'\'(p_1) = -2 < 0\\), confirming this is a maximum.<br><br>At \\(p_1 = 0.5\\): \\(f(0.5) = 0.25\\).<br>At \\(p_1 = 2/3\\): \\(f(2/3) = 2/9 \\approx 0.222\\).<br>At \\(p_1 = 3/4\\): \\(f(3/4) = 3/16 = 0.1875\\).<br><br>The ratio of events needed for unequal versus equal allocation is \\(0.25 / [p_1(1-p_1)]\\). For 2:1 allocation this is \\(0.25 / (2/9) = 1.125\\) (12.5% more events). For 3:1 allocation, \\(0.25 / 0.1875 = 1.333\\) (33% more events).<br><br>This is the AM-GM inequality at work: the product \\(p_1 p_2\\) is maximized when \\(p_1 = p_2\\) given \\(p_1 + p_2 = 1\\). Intuitively, information about the hazard ratio comes from comparing the two groups, and the comparison is most efficient when both groups are well-represented.'
                }
            ]
        }
    ]
});
