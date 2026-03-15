window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Parametric Survival & Competing Risks',
    subtitle: 'Full Distributional Models and Multiple Failure Types',
    sections: [
        // ============================================================
        // SECTION 1: Why Parametric? Efficiency and Extrapolation
        // ============================================================
        {
            id: 'ch16-sec01',
            title: 'Why Parametric? Efficiency and Extrapolation',
            content: `
                <h2>Why Parametric? Efficiency and Extrapolation</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>In the previous chapters we developed the Cox proportional hazards model, a semiparametric approach that leaves the baseline hazard completely unspecified. This flexibility comes at a cost: the Cox model cannot extrapolate beyond observed event times, provides no smooth estimate of the hazard function itself, and sacrifices some statistical efficiency when the true hazard has a known parametric form.</p>
                        <p>This chapter develops fully parametric survival models (exponential, Weibull, Gompertz, log-normal, log-logistic), introduces the accelerated failure time (AFT) representation, and then extends the framework to handle <strong>competing risks</strong>, where subjects can fail from multiple distinct causes.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">The Parametric vs. Semiparametric Trade-off</div>
                    <div class="env-body">
                        <p>Recall that the Cox model estimates hazard ratios \\(\\exp(\\beta^\\top x)\\) without specifying \\(h_0(t)\\). This is elegant for hypothesis testing about covariate effects, but suppose we need to:</p>
                        <ul>
                            <li><strong>Predict</strong> the median survival time for a new patient.</li>
                            <li><strong>Extrapolate</strong> survival beyond the study period (common in health economic evaluations).</li>
                            <li><strong>Estimate the hazard shape</strong> (is it increasing? bathtub-shaped?).</li>
                            <li><strong>Maximize efficiency</strong> when we have prior knowledge about the failure mechanism.</li>
                        </ul>
                        <p>For all of these tasks, parametric models are more appropriate. The key question is always: does the parametric assumption hold? If it does, we gain efficiency; if it does not, we gain bias.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.1 (Parametric Survival Model)</div>
                    <div class="env-body">
                        <p>A <strong>parametric survival model</strong> specifies the survival function \\(S(t \\mid x)\\) (or equivalently the hazard \\(h(t \\mid x)\\) or density \\(f(t \\mid x)\\)) as a known function of time \\(t\\), covariates \\(x\\), and a finite-dimensional parameter vector \\(\\theta\\). That is,</p>
                        \\[
                            f(t \\mid x) = f(t; \\theta, x), \\quad \\theta \\in \\Theta \\subseteq \\mathbb{R}^p.
                        \\]
                        <p>The likelihood for right-censored data \\(\\{(t_i, \\delta_i, x_i)\\}_{i=1}^n\\) is</p>
                        \\[
                            L(\\theta) = \\prod_{i=1}^n \\bigl[ f(t_i; \\theta, x_i) \\bigr]^{\\delta_i} \\bigl[ S(t_i; \\theta, x_i) \\bigr]^{1 - \\delta_i},
                        \\]
                        <p>where \\(\\delta_i = 1\\) if the event is observed and \\(\\delta_i = 0\\) if censored.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Efficiency Gains)</div>
                    <div class="env-body">
                        <p>When the parametric model is correctly specified, MLE is asymptotically efficient, achieving the Cramer-Rao lower bound. The Cox partial likelihood estimator, by contrast, discards information about \\(h_0(t)\\) and therefore has larger asymptotic variance for \\(\\beta\\). The efficiency loss is typically modest (5-15%) for regression coefficients but can be substantial for predictions of absolute risk.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.1 (Parametric vs. Semiparametric Efficiency)</div>
                    <div class="env-body">
                        <p>Let \\(\\hat{\\beta}_{\\text{Cox}}\\) be the partial likelihood estimator and \\(\\hat{\\beta}_{\\text{MLE}}\\) the parametric MLE under a correctly specified model. Then</p>
                        \\[
                            \\text{ARE}(\\hat{\\beta}_{\\text{Cox}}, \\hat{\\beta}_{\\text{MLE}}) = \\frac{\\text{Var}(\\hat{\\beta}_{\\text{MLE}})}{\\text{Var}(\\hat{\\beta}_{\\text{Cox}})} \\leq 1,
                        \\]
                        <p>with equality when the baseline hazard contributes no additional information about \\(\\beta\\) (which generically does not happen in parametric models). The efficiency ratio depends on the censoring proportion and the parametric family; for exponential data with moderate censoring, ARE is typically around 0.85-0.95.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 16.1 (Extrapolation in Health Economics)</div>
                    <div class="env-body">
                        <p>A clinical trial follows cancer patients for 3 years. The Kaplan-Meier curve estimates survival only up to 36 months. However, a cost-effectiveness analysis requires a lifetime horizon (perhaps 30 years). To extrapolate, we fit several parametric models to the trial data, assess goodness of fit, and then project the chosen model forward. The choice between, say, Weibull and log-logistic can dramatically affect the incremental cost-effectiveness ratio (ICER), making model selection a critical decision in health technology assessment.</p>
                    </div>
                </div>
            `,
            exercises: [
                {
                    question: 'Explain why the Cox proportional hazards model cannot directly provide an estimate of the median survival time for a new patient, while a parametric model can. What additional step would be required for the Cox model to produce such an estimate?',
                    hint: 'Think about what quantity the Cox model leaves unspecified and how that affects absolute survival predictions.',
                    solution: 'The Cox model estimates hazard ratios \\(\\exp(\\hat{\\beta}^\\top x)\\) but leaves the baseline hazard \\(h_0(t)\\) completely unspecified. The survival function is \\(S(t \\mid x) = S_0(t)^{\\exp(\\hat{\\beta}^\\top x)}\\), which requires an estimate of the baseline survival \\(S_0(t)\\). While we can use the Breslow estimator \\(\\hat{S}_0(t)\\) for this purpose, this is a step-function estimate defined only at observed event times, so it cannot extrapolate beyond the last observed time. In contrast, a parametric model specifies \\(S(t \\mid x; \\theta)\\) as a smooth, closed-form function, so the median survival \\(t_{0.5}\\) is found by solving \\(S(t_{0.5} \\mid x; \\hat{\\theta}) = 0.5\\), which is valid for all \\(t > 0\\), including beyond the study period.'
                },
                {
                    question: 'Consider right-censored survival data \\((t_i, \\delta_i)\\) for \\(i = 1, \\ldots, n\\) with no covariates. Write down the log-likelihood for a parametric model with hazard function \\(h(t; \\theta)\\) and show that it can be expressed in terms of the hazard and cumulative hazard alone.',
                    hint: 'Use the relationships \\(f(t) = h(t) S(t)\\) and \\(S(t) = \\exp(-H(t))\\), where \\(H(t) = \\int_0^t h(u)\\,du\\).',
                    solution: 'Starting from the general likelihood \\(L(\\theta) = \\prod_{i=1}^n f(t_i; \\theta)^{\\delta_i} S(t_i; \\theta)^{1 - \\delta_i}\\), we use \\(f(t) = h(t) S(t)\\) to write each factor as \\(h(t_i)^{\\delta_i} S(t_i)\\). Since \\(S(t) = \\exp(-H(t))\\) where \\(H(t) = \\int_0^t h(u)\\,du\\) is the cumulative hazard, the log-likelihood becomes:\\[\\ell(\\theta) = \\sum_{i=1}^n \\bigl[ \\delta_i \\log h(t_i; \\theta) - H(t_i; \\theta) \\bigr].\\]This is the fundamental form for parametric survival model fitting. The first term rewards models that assign high hazard at observed event times; the second term penalizes models that accumulate too much hazard over observed lifetimes (whether censored or not). This mirrors the Poisson process interpretation of survival analysis: events occur according to an inhomogeneous Poisson process with rate \\(h(t)\\), and \\(H(t)\\) is the expected number of events by time \\(t\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Exponential, Weibull, and Gompertz Models
        // ============================================================
        {
            id: 'ch16-sec02',
            title: 'Exponential, Weibull, and Gompertz Models',
            content: `
                <h2>Exponential, Weibull, and Gompertz Models</h2>

                <p>We now introduce the three most widely used parametric hazard models, each encoding a different assumption about how the failure rate evolves over time.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.2 (Exponential Model)</div>
                    <div class="env-body">
                        <p>The <strong>exponential model</strong> assumes a constant hazard rate:</p>
                        \\[
                            h(t) = \\lambda, \\quad \\lambda > 0.
                        \\]
                        <p>This gives:</p>
                        \\[
                            S(t) = e^{-\\lambda t}, \\quad f(t) = \\lambda e^{-\\lambda t}, \\quad H(t) = \\lambda t.
                        \\]
                        <p>The exponential distribution is the only continuous distribution with the <strong>memoryless property</strong>: \\(P(T > t + s \\mid T > t) = P(T > s)\\). This means the failure rate does not depend on how long the unit has already survived.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.3 (Weibull Model)</div>
                    <div class="env-body">
                        <p>The <strong>Weibull model</strong> generalizes the exponential by allowing the hazard to be monotonically increasing or decreasing:</p>
                        \\[
                            h(t) = \\lambda\\, p\\, (\\lambda t)^{p-1}, \\quad \\lambda > 0,\\; p > 0,
                        \\]
                        <p>where \\(\\lambda\\) is the rate (or scale) parameter and \\(p\\) is the shape parameter. Equivalently, using the parametrization with scale \\(b = 1/\\lambda\\):</p>
                        \\[
                            h(t) = \\frac{p}{b} \\left(\\frac{t}{b}\\right)^{p-1}.
                        \\]
                        <p>The survival function and cumulative hazard are:</p>
                        \\[
                            S(t) = \\exp\\bigl(-(\\lambda t)^p\\bigr), \\quad H(t) = (\\lambda t)^p.
                        \\]
                        <p>Key cases:</p>
                        <ul>
                            <li>\\(p = 1\\): Exponential (constant hazard).</li>
                            <li>\\(p > 1\\): Increasing hazard (aging, wear-out).</li>
                            <li>\\(p < 1\\): Decreasing hazard (infant mortality, early failures).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.4 (Gompertz Model)</div>
                    <div class="env-body">
                        <p>The <strong>Gompertz model</strong> assumes an exponentially increasing (or decreasing) hazard:</p>
                        \\[
                            h(t) = \\lambda \\exp(\\gamma t), \\quad \\lambda > 0.
                        \\]
                        <p>When \\(\\gamma > 0\\), the hazard grows exponentially, which is the classical model for human mortality (Gompertz's law of mortality, 1825). When \\(\\gamma = 0\\), it reduces to the exponential model. When \\(\\gamma < 0\\), the hazard decreases over time.</p>
                        <p>The cumulative hazard and survival function are:</p>
                        \\[
                            H(t) = \\frac{\\lambda}{\\gamma}\\bigl(e^{\\gamma t} - 1\\bigr), \\quad S(t) = \\exp\\!\\left(-\\frac{\\lambda}{\\gamma}(e^{\\gamma t} - 1)\\right).
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 16.2 (Weibull is the Only PH and AFT Model)</div>
                    <div class="env-body">
                        <p>Among all parametric families, the Weibull distribution is the <strong>only</strong> distribution that simultaneously admits both a proportional hazards (PH) representation and an accelerated failure time (AFT) representation. In the PH form with covariate \\(x\\):</p>
                        \\[
                            h(t \\mid x) = h_0(t) \\exp(\\beta^\\top x),
                        \\]
                        <p>and in the AFT form:</p>
                        \\[
                            \\log T = \\mu + \\sigma^\\top x + \\sigma W, \\quad W \\sim \\text{Gumbel (standard extreme value)}.
                        \\]
                        <p>The parameters are related by \\(p = 1/\\sigma\\) and the regression coefficients transform as \\(\\beta_{\\text{PH}} = -\\beta_{\\text{AFT}} / \\sigma\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch</div>
                    <div class="env-body">
                        <p>For PH, we need \\(h(t \\mid x) = h_0(t) \\cdot c(x)\\), i.e., the hazard factors into a time component and a covariate component. For AFT, we need \\(S(t \\mid x) = S_0(t / \\phi(x))\\), i.e., covariates multiply time by an acceleration factor.</p>
                        <p>Both conditions simultaneously require:</p>
                        \\[
                            h_0(t) \\cdot c(x) = h_0(t/\\phi(x)) / \\phi(x).
                        \\]
                        <p>Setting \\(x = 0\\) (so \\(c(0) = 1\\) and \\(\\phi(0) = 1\\)) and differentiating with respect to \\(t\\), one can show that the baseline hazard must satisfy \\(h_0(t) = \\alpha t^{p-1}\\) for constants \\(\\alpha, p > 0\\), which is precisely the Weibull hazard.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 16.2 (MLE for the Weibull Model)</div>
                    <div class="env-body">
                        <p>For the Weibull with hazard \\(h(t) = (p/b)(t/b)^{p-1}\\), the log-likelihood for right-censored data \\(\\{(t_i, \\delta_i)\\}\\) is:</p>
                        \\[
                            \\ell(p, b) = \\sum_{i=1}^n \\left[ \\delta_i \\left( \\log p - p \\log b + (p-1) \\log t_i \\right) - \\left(\\frac{t_i}{b}\\right)^p \\right].
                        \\]
                        <p>Setting \\(\\partial \\ell / \\partial b = 0\\) yields \\(\\hat{b}^p = \\sum_i t_i^p / \\sum_i \\delta_i\\), and \\(\\hat{p}\\) is found by solving a nonlinear equation numerically. With covariates, we typically parametrize \\(\\log b_i = \\beta_0 + \\beta^\\top x_i\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch16-weibull-hazard-shapes',
                    title: 'Weibull Hazard Functions for Different Shape Parameters',
                    description: 'Explore how the Weibull shape parameter p controls whether the hazard is decreasing (p < 1), constant (p = 1), or increasing (p > 1). The scale parameter lambda controls the overall level.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 400,
                            scale: 40,
                            originX: 70,
                            originY: 340
                        });

                        var shapeP = 1.0;
                        var scaleLam = 0.5;

                        function weibullHazard(t, p, lam) {
                            if (t <= 0) return 0;
                            return lam * p * Math.pow(lam * t, p - 1);
                        }

                        function weibullSurvival(t, p, lam) {
                            if (t <= 0) return 1;
                            return Math.exp(-Math.pow(lam * t, p));
                        }

                        function draw() {
                            viz.clear();

                            var xMax = 10;
                            var yMax = 7;
                            var ctx = viz.ctx;

                            // Draw grid manually for custom axis
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= xMax; gx += 1) {
                                var sx = viz.originX + gx * viz.scale;
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = 0; gy <= yMax; gy += 1) {
                                var sy = viz.originY - gy * viz.scale;
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.width - 10, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.originX, 10); ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 1; tx <= xMax; tx += 1) {
                                ctx.fillText(tx, viz.originX + tx * viz.scale, viz.originY + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 1; ty <= yMax; ty += 1) {
                                ctx.fillText(ty.toFixed(0), viz.originX - 6, viz.originY - ty * viz.scale);
                            }

                            // Draw fixed reference curves for comparison
                            var shapes = [
                                { p: 0.5, color: viz.colors.blue, label: 'p = 0.5' },
                                { p: 1.0, color: viz.colors.green, label: 'p = 1.0' },
                                { p: 2.0, color: viz.colors.orange, label: 'p = 2.0' },
                                { p: 3.0, color: viz.colors.purple, label: 'p = 3.0' }
                            ];

                            for (var si = 0; si < shapes.length; si++) {
                                var sp = shapes[si];
                                ctx.strokeStyle = sp.color;
                                ctx.lineWidth = 1;
                                ctx.globalAlpha = 0.3;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                var started = false;
                                for (var j = 0; j <= 400; j++) {
                                    var tt = 0.01 + (xMax - 0.01) * j / 400;
                                    var hh = weibullHazard(tt, sp.p, scaleLam);
                                    if (!isFinite(hh) || hh > yMax + 1) { started = false; continue; }
                                    var sxx = viz.originX + tt * viz.scale;
                                    var syy = viz.originY - hh * viz.scale;
                                    if (!started) { ctx.moveTo(sxx, syy); started = true; }
                                    else ctx.lineTo(sxx, syy);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.globalAlpha = 1.0;
                            }

                            // Draw the interactive curve (current slider value)
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            var startedMain = false;
                            for (var k = 0; k <= 500; k++) {
                                var tVal = 0.01 + (xMax - 0.01) * k / 500;
                                var hVal = weibullHazard(tVal, shapeP, scaleLam);
                                if (!isFinite(hVal) || hVal > yMax + 1) { startedMain = false; continue; }
                                var sxm = viz.originX + tVal * viz.scale;
                                var sym = viz.originY - hVal * viz.scale;
                                if (!startedMain) { ctx.moveTo(sxm, sym); startedMain = true; }
                                else ctx.lineTo(sxm, sym);
                            }
                            ctx.stroke();

                            // Legend
                            var legendX = viz.width - 155;
                            var legendY = 25;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            for (var li = 0; li < shapes.length; li++) {
                                ctx.fillStyle = shapes[li].color;
                                ctx.globalAlpha = 0.5;
                                ctx.fillRect(legendX, legendY + li * 18 - 4, 16, 8);
                                ctx.globalAlpha = 1.0;
                                ctx.fillText(shapes[li].label, legendX + 22, legendY + li * 18);
                            }
                            // Active curve label
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(legendX, legendY + shapes.length * 18 - 4, 16, 8);
                            ctx.fillText('p = ' + shapeP.toFixed(2) + ' (active)', legendX + 22, legendY + shapes.length * 18);

                            // Title and axis labels
                            viz.screenText('Weibull Hazard: h(t) = \u03BB p (\u03BBt)^(p-1)', viz.width / 2, 14, viz.colors.white, 13, 'center', 'top');
                            viz.screenText('Time t', viz.width / 2, viz.height - 8, viz.colors.text, 11, 'center', 'bottom');
                            ctx.save();
                            ctx.translate(14, viz.height / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Hazard h(t)', 0, 0);
                            ctx.restore();

                            // Annotation about hazard behavior
                            var behavior = shapeP < 1 ? 'Decreasing hazard (infant mortality)' :
                                           shapeP === 1 ? 'Constant hazard (memoryless)' :
                                           'Increasing hazard (wear-out / aging)';
                            viz.screenText(behavior, viz.width / 2, viz.height - 28, viz.colors.yellow, 12, 'center', 'bottom');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Shape p', 0.2, 5.0, shapeP, 0.05, function(val) {
                            shapeP = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Rate \u03BB', 0.1, 2.0, scaleLam, 0.05, function(val) {
                            scaleLam = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Weibull distribution reduces to the exponential distribution when the shape parameter \\(p = 1\\). Verify this by checking the hazard, survival function, and density.',
                    hint: 'Substitute \\(p = 1\\) into each Weibull formula.',
                    solution: 'The Weibull hazard is \\(h(t) = \\lambda p (\\lambda t)^{p-1}\\). Setting \\(p = 1\\): \\(h(t) = \\lambda \\cdot 1 \\cdot (\\lambda t)^0 = \\lambda\\), a constant. The survival function: \\(S(t) = \\exp(-(\\lambda t)^1) = e^{-\\lambda t}\\). The density: \\(f(t) = h(t) S(t) = \\lambda e^{-\\lambda t}\\). All three match the exponential distribution with rate \\(\\lambda\\).'
                },
                {
                    question: 'For the Gompertz model with \\(h(t) = \\lambda e^{\\gamma t}\\), derive the median survival time \\(t_{0.5}\\) satisfying \\(S(t_{0.5}) = 0.5\\).',
                    hint: 'First write the survival function, set it equal to 0.5, and solve for \\(t\\).',
                    solution: 'The cumulative hazard is \\(H(t) = \\int_0^t \\lambda e^{\\gamma u}\\,du = \\frac{\\lambda}{\\gamma}(e^{\\gamma t} - 1)\\). The survival function is \\(S(t) = \\exp\\bigl(-\\frac{\\lambda}{\\gamma}(e^{\\gamma t} - 1)\\bigr)\\). Setting \\(S(t_{0.5}) = 0.5\\):\\[\\frac{\\lambda}{\\gamma}(e^{\\gamma t_{0.5}} - 1) = \\log 2.\\]Solving for \\(t_{0.5}\\):\\[e^{\\gamma t_{0.5}} = 1 + \\frac{\\gamma \\log 2}{\\lambda}, \\quad t_{0.5} = \\frac{1}{\\gamma} \\log\\!\\left(1 + \\frac{\\gamma \\log 2}{\\lambda}\\right).\\]This is well-defined provided \\(1 + \\gamma \\log 2 / \\lambda > 0\\). For \\(\\gamma > 0\\), this is always satisfied. Note that as \\(\\gamma \\to 0\\), L\'Hopital gives \\(t_{0.5} \\to \\log 2 / \\lambda\\), recovering the exponential median.'
                },
                {
                    question: 'Suppose you observe \\(n = 100\\) survival times from a Weibull distribution with no censoring. The sufficient statistics are \\(\\sum_{i=1}^n \\log t_i = 150\\) and \\(\\sum_{i=1}^n t_i^{\\hat{p}} = 200\\) at the MLE \\(\\hat{p} = 1.5\\). Find the MLE \\(\\hat{b}\\) for the scale parameter.',
                    hint: 'Use the result from Example 16.2: with no censoring, all \\(\\delta_i = 1\\), so \\(\\sum \\delta_i = n\\).',
                    solution: 'From the first-order condition for \\(b\\), with \\(\\delta_i = 1\\) for all \\(i\\) (no censoring), we have \\(\\hat{b}^p = \\frac{1}{n} \\sum_{i=1}^n t_i^p\\). Substituting the given values: \\(\\hat{b}^{1.5} = 200 / 100 = 2\\). Therefore \\(\\hat{b} = 2^{1/1.5} = 2^{2/3} \\approx 1.587\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: The AFT Representation
        // ============================================================
        {
            id: 'ch16-sec03',
            title: 'The AFT Representation',
            content: `
                <h2>The AFT Representation</h2>

                <p>The <strong>accelerated failure time</strong> (AFT) model provides an alternative to the proportional hazards framework. Instead of modifying the hazard multiplicatively, AFT models modify <em>time itself</em>: covariates speed up or slow down the passage of time experienced by a subject.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.5 (Accelerated Failure Time Model)</div>
                    <div class="env-body">
                        <p>A survival model is an <strong>AFT model</strong> if it takes the form</p>
                        \\[
                            \\log T = \\mu + \\alpha^\\top x + \\sigma W,
                        \\]
                        <p>where \\(\\mu\\) is an intercept, \\(\\alpha\\) is a vector of regression coefficients, \\(\\sigma > 0\\) is a scale parameter, and \\(W\\) has a specified distribution (the error distribution). Equivalently, this says</p>
                        \\[
                            T = e^{\\mu + \\alpha^\\top x} \\cdot e^{\\sigma W} = \\phi(x) \\cdot T_0,
                        \\]
                        <p>where \\(\\phi(x) = \\exp(\\alpha^\\top x)\\) is the <strong>acceleration factor</strong> and \\(T_0 = e^{\\mu + \\sigma W}\\) has the baseline distribution. If \\(\\phi(x) > 1\\), survival is prolonged (time is "decelerated"); if \\(\\phi(x) < 1\\), failure is accelerated.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Interpreting the Acceleration Factor</div>
                    <div class="env-body">
                        <p>In an AFT model, a covariate with coefficient \\(\\alpha_j > 0\\) literally "stretches" time by a factor of \\(e^{\\alpha_j}\\) per unit increase. For instance, if \\(e^{\\alpha_j} = 2\\), a treated subject lives twice as long (on the time scale) as an untreated one. This is more directly interpretable than the hazard ratio: "the treatment doubles survival time" vs. "the treatment halves the hazard."</p>
                        <p>Graphically, the AFT property means that the survival curves for different covariate values are <strong>horizontal shifts</strong> of each other on the log-time axis (or equivalently, horizontal stretches/compressions on the original time axis).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 16.3 (AFT Survival Function)</div>
                    <div class="env-body">
                        <p>Under the AFT model, the survival function satisfies</p>
                        \\[
                            S(t \\mid x) = S_0\\!\\left(\\frac{t}{\\phi(x)}\\right) = S_0\\bigl(t \\cdot e^{-\\alpha^\\top x}\\bigr),
                        \\]
                        <p>where \\(S_0\\) is the baseline survival function corresponding to \\(x = 0\\). The hazard transforms as</p>
                        \\[
                            h(t \\mid x) = \\frac{1}{\\phi(x)}\\, h_0\\!\\left(\\frac{t}{\\phi(x)}\\right).
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Since \\(T = \\phi(x) T_0\\), we have</p>
                        \\[
                            S(t \\mid x) = P(T > t \\mid x) = P(\\phi(x) T_0 > t) = P\\!\\left(T_0 > \\frac{t}{\\phi(x)}\\right) = S_0\\!\\left(\\frac{t}{\\phi(x)}\\right).
                        \\]
                        <p>For the hazard, use \\(h(t \\mid x) = f(t \\mid x) / S(t \\mid x)\\). The density is \\(f(t \\mid x) = -S'(t \\mid x) = -S_0'(t/\\phi(x)) \\cdot (1/\\phi(x)) = f_0(t/\\phi(x)) / \\phi(x)\\). Therefore</p>
                        \\[
                            h(t \\mid x) = \\frac{f_0(t/\\phi(x)) / \\phi(x)}{S_0(t/\\phi(x))} = \\frac{1}{\\phi(x)} h_0\\!\\left(\\frac{t}{\\phi(x)}\\right).
                        \\]
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Common AFT Error Distributions)</div>
                    <div class="env-body">
                        <p>The distribution of \\(W\\) determines the baseline survival distribution for \\(T\\):</p>
                        <table style="width:100%; border-collapse:collapse; margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="text-align:left; padding:4px;">Distribution of \\(W\\)</th>
                                <th style="text-align:left; padding:4px;">Distribution of \\(T\\)</th>
                                <th style="text-align:left; padding:4px;">PH Model?</th>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Standard extreme value (Gumbel)</td>
                                <td style="padding:4px;">Weibull</td>
                                <td style="padding:4px;">Yes</td>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Standard normal</td>
                                <td style="padding:4px;">Log-normal</td>
                                <td style="padding:4px;">No</td>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Standard logistic</td>
                                <td style="padding:4px;">Log-logistic</td>
                                <td style="padding:4px;">No</td>
                            </tr>
                            <tr>
                                <td style="padding:4px;">\\(\\log(\\text{Gamma})\\)</td>
                                <td style="padding:4px;">Generalized gamma</td>
                                <td style="padding:4px;">No (in general)</td>
                            </tr>
                        </table>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch16-aft-acceleration',
                    title: 'Acceleration Factor: Shifting Survival Curves Horizontally',
                    description: 'See how the AFT acceleration factor phi stretches or compresses the baseline survival curve along the time axis. Compare with the PH model which shifts curves vertically on the log-survival scale.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 400,
                            scale: 40,
                            originX: 70,
                            originY: 350
                        });

                        var accelFactor = 1.0;
                        var baseShape = 2.0;
                        var baseLam = 0.3;

                        function weibullSurv(t, p, lam) {
                            if (t <= 0) return 1;
                            return Math.exp(-Math.pow(lam * t, p));
                        }

                        function draw() {
                            viz.clear();

                            var xMax = 11;
                            var yMax = 8;
                            var ctx = viz.ctx;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= xMax; gx++) {
                                var sx = viz.originX + gx * viz.scale;
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = 0; gy <= yMax; gy++) {
                                var sy = viz.originY - gy * viz.scale;
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.width - 10, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.originX, 10); ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 1; tx <= xMax; tx++) {
                                ctx.fillText(tx, viz.originX + tx * viz.scale, viz.originY + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            var yLabels = [0.2, 0.4, 0.6, 0.8, 1.0];
                            for (var yi = 0; yi < yLabels.length; yi++) {
                                var yv = yLabels[yi];
                                var yScale = yv * yMax;
                                ctx.fillText(yv.toFixed(1), viz.originX - 6, viz.originY - yScale * viz.scale);
                            }

                            var tMax = xMax;

                            // Baseline survival curve S_0(t)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= 500; i++) {
                                var t = tMax * i / 500;
                                var s = weibullSurv(t, baseShape, baseLam) * yMax;
                                var sxp = viz.originX + t * viz.scale;
                                var syp = viz.originY - s * viz.scale;
                                i === 0 ? ctx.moveTo(sxp, syp) : ctx.lineTo(sxp, syp);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // AFT survival curve S(t | x) = S_0(t / phi)
                            var phi = accelFactor;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            for (var j = 0; j <= 500; j++) {
                                var t2 = tMax * j / 500;
                                var s2 = weibullSurv(t2 / phi, baseShape, baseLam) * yMax;
                                var sxp2 = viz.originX + t2 * viz.scale;
                                var syp2 = viz.originY - s2 * viz.scale;
                                j === 0 ? ctx.moveTo(sxp2, syp2) : ctx.lineTo(sxp2, syp2);
                            }
                            ctx.stroke();

                            // Show the horizontal shift at S = 0.5
                            var medianBase = Math.pow(Math.log(2), 1 / baseShape) / baseLam;
                            var medianAFT = medianBase * phi;
                            var sLevel = 0.5 * yMax;

                            if (medianBase <= tMax && medianAFT <= tMax && Math.abs(phi - 1) > 0.05) {
                                // Horizontal arrow
                                var arrowY = viz.originY - sLevel * viz.scale;
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([3, 3]);
                                // Vertical dashed lines down to baseline
                                ctx.beginPath();
                                ctx.moveTo(viz.originX + medianBase * viz.scale, arrowY);
                                ctx.lineTo(viz.originX + medianBase * viz.scale, viz.originY);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(viz.originX + medianAFT * viz.scale, arrowY);
                                ctx.lineTo(viz.originX + medianAFT * viz.scale, viz.originY);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Horizontal line with arrow
                                var x1s = viz.originX + medianBase * viz.scale;
                                var x2s = viz.originX + medianAFT * viz.scale;
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(x1s, arrowY); ctx.lineTo(x2s, arrowY); ctx.stroke();

                                // Arrowhead
                                var dir = phi > 1 ? 1 : -1;
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath();
                                ctx.moveTo(x2s, arrowY);
                                ctx.lineTo(x2s - dir * 8, arrowY - 5);
                                ctx.lineTo(x2s - dir * 8, arrowY + 5);
                                ctx.closePath();
                                ctx.fill();

                                var midX = (x1s + x2s) / 2;
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.font = '11px -apple-system, sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'bottom';
                                ctx.fillText('\u00D7' + phi.toFixed(2), midX, arrowY - 6);
                            }

                            // S=0.5 reference line
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 0.5;
                            ctx.setLineDash([2, 4]);
                            var halfY = viz.originY - sLevel * viz.scale;
                            ctx.beginPath(); ctx.moveTo(viz.originX, halfY); ctx.lineTo(viz.width - 10, halfY); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('S = 0.5', viz.width - 50, halfY - 4);

                            // Legend
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(viz.width - 195, 30); ctx.lineTo(viz.width - 170, 30); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Baseline S\u2080(t)', viz.width - 165, 30);

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(viz.width - 195, 50); ctx.lineTo(viz.width - 170, 50); ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('S(t|x) = S\u2080(t/\u03C6)', viz.width - 165, 50);

                            // Title
                            viz.screenText('AFT: Covariates Stretch/Compress Time', viz.width / 2, 14, viz.colors.white, 13, 'center', 'top');
                            viz.screenText('Time t', viz.width / 2, viz.height - 8, viz.colors.text, 11, 'center', 'bottom');

                            // Annotation
                            var annot = phi > 1 ? 'Survival prolonged (\u03C6 > 1)' :
                                        phi < 1 ? 'Failure accelerated (\u03C6 < 1)' :
                                        'Baseline (\u03C6 = 1)';
                            viz.screenText(annot, viz.width / 2, viz.height - 28, viz.colors.teal, 12, 'center', 'bottom');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Accel. \u03C6 = exp(\u03B1x)', 0.2, 4.0, accelFactor, 0.05, function(val) {
                            accelFactor = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Base shape p', 0.5, 4.0, baseShape, 0.1, function(val) {
                            baseShape = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In an AFT Weibull model with \\(\\log T = 2.5 + 0.3 x_1 - 0.5 x_2 + 0.8 W\\), where \\(W\\) follows a standard extreme value distribution, interpret the coefficients of \\(x_1\\) and \\(x_2\\) in terms of acceleration factors and also convert them to proportional hazards coefficients.',
                    hint: 'The acceleration factor for \\(x_j\\) is \\(e^{\\alpha_j}\\). For Weibull, \\(\\sigma = 1/p\\) and \\(\\beta_{\\text{PH}} = -\\alpha / \\sigma\\).',
                    solution: 'The acceleration factors are \\(\\phi_1 = e^{0.3} \\approx 1.35\\) and \\(\\phi_2 = e^{-0.5} \\approx 0.61\\). A one-unit increase in \\(x_1\\) multiplies survival time by 1.35 (prolongs survival by 35%). A one-unit increase in \\(x_2\\) multiplies survival time by 0.61 (accelerates failure, reducing survival to 61% of baseline). For the PH conversion: \\(\\sigma = 0.8\\), so \\(p = 1/0.8 = 1.25\\). The PH coefficients are \\(\\beta_1^{\\text{PH}} = -0.3/0.8 = -0.375\\) and \\(\\beta_2^{\\text{PH}} = -(-0.5)/0.8 = 0.625\\). As hazard ratios: \\(e^{-0.375} \\approx 0.69\\) (\\(x_1\\) reduces the hazard by 31%) and \\(e^{0.625} \\approx 1.87\\) (\\(x_2\\) nearly doubles the hazard).'
                },
                {
                    question: 'Prove that under the AFT model \\(S(t \\mid x) = S_0(t / \\phi(x))\\), the \\(q\\)-th quantile of the conditional survival distribution satisfies \\(t_q(x) = \\phi(x) \\cdot t_q(0)\\), where \\(t_q(0)\\) is the \\(q\\)-th quantile of the baseline distribution.',
                    hint: 'The \\(q\\)-th quantile of \\(T\\) is defined by \\(S(t_q) = 1 - q\\). Apply this to both the conditional and baseline distributions.',
                    solution: 'The \\(q\\)-th quantile \\(t_q(x)\\) satisfies \\(S(t_q(x) \\mid x) = 1 - q\\). Substituting the AFT form: \\(S_0(t_q(x) / \\phi(x)) = 1 - q\\). But the baseline quantile \\(t_q(0)\\) satisfies \\(S_0(t_q(0)) = 1 - q\\). Since \\(S_0\\) is strictly decreasing (for a continuous survival distribution), the argument must be equal: \\(t_q(x) / \\phi(x) = t_q(0)\\). Therefore \\(t_q(x) = \\phi(x) \\cdot t_q(0)\\). This is a remarkably clean property: every quantile of the survival distribution (including the median, \\(q = 0.5\\)) is simply multiplied by the same acceleration factor \\(\\phi(x) = e^{\\alpha^\\top x}\\). This makes AFT coefficients directly interpretable as percentage changes in any quantile of survival time.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Log-Normal and Log-Logistic Families
        // ============================================================
        {
            id: 'ch16-sec04',
            title: 'Log-Normal and Log-Logistic Families',
            content: `
                <h2>Log-Normal and Log-Logistic Families</h2>

                <p>While the Weibull family restricts the hazard to be monotone, many real-world phenomena exhibit a hazard that first increases and then decreases (or vice versa). The log-normal and log-logistic families offer this flexibility.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.6 (Log-Normal Model)</div>
                    <div class="env-body">
                        <p>The survival time \\(T\\) follows a <strong>log-normal distribution</strong> if \\(\\log T \\sim N(\\mu, \\sigma^2)\\). The density, survival, and hazard functions are:</p>
                        \\[
                            f(t) = \\frac{1}{t \\sigma \\sqrt{2\\pi}} \\exp\\!\\left(-\\frac{(\\log t - \\mu)^2}{2\\sigma^2}\\right),
                        \\]
                        \\[
                            S(t) = 1 - \\Phi\\!\\left(\\frac{\\log t - \\mu}{\\sigma}\\right) = \\Phi\\!\\left(-\\frac{\\log t - \\mu}{\\sigma}\\right),
                        \\]
                        \\[
                            h(t) = \\frac{f(t)}{S(t)} = \\frac{\\phi\\bigl((\\log t - \\mu)/\\sigma\\bigr) / (t\\sigma)}{\\Phi\\bigl(-(\\log t - \\mu)/\\sigma\\bigr)},
                        \\]
                        <p>where \\(\\Phi\\) and \\(\\phi\\) are the standard normal CDF and PDF. The log-normal hazard is <strong>non-monotone</strong>: it increases from 0, reaches a maximum, and then decreases toward 0 as \\(t \\to \\infty\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.7 (Log-Logistic Model)</div>
                    <div class="env-body">
                        <p>The survival time \\(T\\) follows a <strong>log-logistic distribution</strong> if \\(\\log T\\) has a logistic distribution with location \\(\\mu\\) and scale \\(\\sigma\\). Equivalently, with \\(\\alpha = e^{-\\mu/\\sigma}\\) and \\(p = 1/\\sigma\\):</p>
                        \\[
                            S(t) = \\frac{1}{1 + (\\alpha t)^p}, \\quad f(t) = \\frac{\\alpha p (\\alpha t)^{p-1}}{\\bigl(1 + (\\alpha t)^p\\bigr)^2},
                        \\]
                        \\[
                            h(t) = \\frac{\\alpha p (\\alpha t)^{p-1}}{1 + (\\alpha t)^p}.
                        \\]
                        <p>The hazard behavior depends on \\(p\\):</p>
                        <ul>
                            <li>\\(p \\leq 1\\): monotonically decreasing from \\(\\infty\\) (or from \\(\\alpha\\) when \\(p = 1\\)).</li>
                            <li>\\(p > 1\\): increases to a maximum at \\(t^* = \\alpha^{-1}((p-1)/(p+1))^{1/p}\\), then decreases.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Log-Logistic as a Proportional Odds Model)</div>
                    <div class="env-body">
                        <p>The log-logistic model has a special structural property: it is the only parametric family that is a <strong>proportional odds model</strong>. The odds of surviving beyond time \\(t\\) are</p>
                        \\[
                            \\frac{S(t \\mid x)}{1 - S(t \\mid x)} = e^{\\beta^\\top x} \\cdot \\frac{S_0(t)}{1 - S_0(t)}.
                        \\]
                        <p>This parallels the proportional hazards property of the Cox/Weibull model but applies to the survival odds rather than the hazard.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 16.4 (Comparing Tail Behavior)</div>
                    <div class="env-body">
                        <p>The tail behavior of the survival function differs across families:</p>
                        <ul>
                            <li><strong>Weibull/Exponential</strong>: \\(S(t) = \\exp(-(\\lambda t)^p) \\to 0\\) exponentially fast.</li>
                            <li><strong>Log-normal</strong>: \\(S(t) \\to 0\\) faster than any power but slower than exponential (the complementary normal CDF tail).</li>
                            <li><strong>Log-logistic</strong>: \\(S(t) \\sim C \\cdot t^{-p}\\) as \\(t \\to \\infty\\), a polynomial (heavy) tail.</li>
                        </ul>
                        <p>This has practical implications: the log-logistic and log-normal models predict a longer right tail (more survivors at extreme times), which is often more appropriate for diseases with a "cured" fraction or very heterogeneous populations.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 16.3 (Model Selection: AIC Comparison)</div>
                    <div class="env-body">
                        <p>We fit four parametric models to remission data from an acute leukemia trial (\\(n = 42\\) patients, 30% censored). The results:</p>
                        <table style="width:100%; border-collapse:collapse; margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="text-align:left; padding:4px;">Model</th>
                                <th style="text-align:center; padding:4px;">Log-likelihood</th>
                                <th style="text-align:center; padding:4px;">Parameters</th>
                                <th style="text-align:center; padding:4px;">AIC</th>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Exponential</td>
                                <td style="text-align:center; padding:4px;">-98.3</td>
                                <td style="text-align:center; padding:4px;">1</td>
                                <td style="text-align:center; padding:4px;">198.6</td>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Weibull</td>
                                <td style="text-align:center; padding:4px;">-95.1</td>
                                <td style="text-align:center; padding:4px;">2</td>
                                <td style="text-align:center; padding:4px;">194.2</td>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Log-normal</td>
                                <td style="text-align:center; padding:4px;">-94.8</td>
                                <td style="text-align:center; padding:4px;">2</td>
                                <td style="text-align:center; padding:4px;">193.6</td>
                            </tr>
                            <tr>
                                <td style="padding:4px;">Log-logistic</td>
                                <td style="text-align:center; padding:4px;">-95.0</td>
                                <td style="text-align:center; padding:4px;">2</td>
                                <td style="text-align:center; padding:4px;">194.0</td>
                            </tr>
                        </table>
                        <p>The log-normal has the lowest AIC, suggesting a non-monotone hazard. However, the differences are small; in practice, we should also inspect hazard plots and consider clinical plausibility.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'For the log-logistic survival function \\(S(t) = 1 / (1 + (\\alpha t)^p)\\), verify that when \\(p > 1\\), the hazard function \\(h(t)\\) first increases and then decreases. Find the time \\(t^*\\) at which the hazard is maximized.',
                    hint: 'Set \\(dh/dt = 0\\) and solve. You may find it easier to work with the substitution \\(u = (\\alpha t)^p\\).',
                    solution: 'The hazard is \\(h(t) = \\alpha p (\\alpha t)^{p-1} / (1 + (\\alpha t)^p)\\). Let \\(u = \\alpha t\\). Then \\(h = \\alpha p u^{p-1} / (1 + u^p)\\). To find the maximum, compute \\(dh/du = \\alpha p [(p-1)u^{p-2}(1+u^p) - u^{p-1} \\cdot p u^{p-1}] / (1+u^p)^2 = \\alpha p u^{p-2} [(p-1)(1+u^p) - p u^p] / (1+u^p)^2 = \\alpha p u^{p-2} [p - 1 - u^p] / (1+u^p)^2\\). Setting the numerator to zero: \\(u^p = p - 1\\), so \\(u^* = (p-1)^{1/p}\\) and \\(t^* = \\alpha^{-1}(p-1)^{1/p}\\). For \\(p > 1\\), \\(p - 1 > 0\\) so \\(t^*\\) exists and is positive. For \\(t < t^*\\), \\(u^p < p - 1\\) so \\(dh/du > 0\\) (increasing). For \\(t > t^*\\), \\(dh/du < 0\\) (decreasing). This confirms the hump-shaped hazard.'
                },
                {
                    question: 'The log-normal model is not a proportional hazards model. Show this explicitly by demonstrating that \\(h(t \\mid x) / h(t \\mid 0)\\) depends on \\(t\\), where \\(h\\) is the log-normal hazard with linear predictor \\(\\mu(x) = \\mu_0 + \\beta x\\).',
                    hint: 'Write the hazard ratio and show it involves \\(t\\)-dependent terms that do not cancel.',
                    solution: 'Under the log-normal AFT model, \\(\\log T \\mid x \\sim N(\\mu_0 + \\beta x, \\sigma^2)\\). The hazard is \\(h(t \\mid x) = \\phi(z(t,x)) / (t \\sigma \\Phi(-z(t,x)))\\) where \\(z(t,x) = (\\log t - \\mu_0 - \\beta x) / \\sigma\\). The hazard ratio is:\\[\\frac{h(t \\mid x)}{h(t \\mid 0)} = \\frac{\\phi(z(t,x)) \\cdot \\Phi(-z(t,0))}{\\phi(z(t,0)) \\cdot \\Phi(-z(t,x))}.\\]Since \\(z(t,x) = z(t,0) - \\beta x / \\sigma\\), we have \\(\\phi(z(t,x)) / \\phi(z(t,0)) = \\exp(-\\frac{1}{2}[z(t,x)^2 - z(t,0)^2])\\), which depends on \\(z(t,0)\\) and hence on \\(t\\). Moreover, the ratio \\(\\Phi(-z(t,0)) / \\Phi(-z(t,x))\\) also depends on \\(t\\). Since neither factor is constant in \\(t\\), the hazard ratio is time-dependent, confirming the log-normal is not a PH model.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: The Competing Risks Framework
        // ============================================================
        {
            id: 'ch16-sec05',
            title: 'The Competing Risks Framework',
            content: `
                <h2>The Competing Risks Framework</h2>

                <p>So far, we have treated failure as a single event. In many applications, however, subjects can fail from <em>multiple distinct causes</em>, and the occurrence of one event precludes the others. This is the <strong>competing risks</strong> setting.</p>

                <div class="env-block intuition">
                    <div class="env-title">Motivating Examples</div>
                    <div class="env-body">
                        <ul>
                            <li><strong>Cardiovascular study</strong>: Patients may die from cardiac causes, cancer, or other causes.</li>
                            <li><strong>Bone marrow transplant</strong>: Patients may relapse (treatment failure) or die in remission (treatment-related mortality).</li>
                            <li><strong>Engineering</strong>: A machine may fail due to motor breakdown, electronic failure, or structural fatigue.</li>
                            <li><strong>Labor economics</strong>: Workers may exit unemployment by finding a job, retiring, or leaving the labor force.</li>
                        </ul>
                        <p>In each case, the event of interest is the first failure, but we want to understand each cause separately.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.8 (Competing Risks Data)</div>
                    <div class="env-body">
                        <p>In the competing risks setting, we observe \\((T_i, D_i, X_i)\\) for each subject \\(i\\), where:</p>
                        <ul>
                            <li>\\(T_i = \\min(T_i^{(1)}, T_i^{(2)}, \\ldots, T_i^{(K)})\\) is the time of the first event, where \\(T_i^{(k)}\\) is the latent failure time for cause \\(k\\).</li>
                            <li>\\(D_i \\in \\{0, 1, 2, \\ldots, K\\}\\) indicates the cause of failure (\\(D_i = 0\\) for censoring, \\(D_i = k\\) for cause \\(k\\)).</li>
                            <li>\\(X_i\\) is the covariate vector.</li>
                        </ul>
                        <p>Key constraint: we only observe the cause that occurs first. The latent times \\(T_i^{(j)}\\) for \\(j \\neq D_i\\) are unobservable.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.9 (Cause-Specific Hazard)</div>
                    <div class="env-body">
                        <p>The <strong>cause-specific hazard</strong> for cause \\(k\\) is</p>
                        \\[
                            h_k(t) = \\lim_{\\Delta t \\to 0} \\frac{P(t \\leq T < t + \\Delta t,\\; D = k \\mid T \\geq t)}{\\Delta t}.
                        \\]
                        <p>This is the instantaneous rate of failure from cause \\(k\\), given survival to time \\(t\\) (i.e., no failure from <em>any</em> cause by time \\(t\\)). The overall hazard is \\(h(t) = \\sum_{k=1}^K h_k(t)\\), and the overall survival function is</p>
                        \\[
                            S(t) = \\exp\\!\\left(-\\int_0^t h(u)\\,du\\right) = \\exp\\!\\left(-\\sum_{k=1}^K H_k(t)\\right).
                        \\]
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.10 (Cumulative Incidence Function)</div>
                    <div class="env-body">
                        <p>The <strong>cumulative incidence function</strong> (CIF) for cause \\(k\\), also called the <strong>subdistribution function</strong>, is</p>
                        \\[
                            F_k(t) = P(T \\leq t,\\; D = k) = \\int_0^t h_k(u) \\, S(u)\\, du.
                        \\]
                        <p>The CIF gives the probability of having failed from cause \\(k\\) by time \\(t\\), accounting for the possibility of failing from other causes first. The CIFs satisfy the partition:</p>
                        \\[
                            \\sum_{k=1}^K F_k(t) = 1 - S(t) = F(t).
                        \\]
                        <p>That is, the overall failure probability is the sum of the individual CIFs.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: The Naive Kaplan-Meier Trap</div>
                    <div class="env-body">
                        <p>A common but <strong>incorrect</strong> approach is to estimate the "marginal survival" for cause \\(k\\) by treating all other causes as censoring and applying the standard Kaplan-Meier estimator. The resulting \\(1 - \\hat{S}_k^{\\text{KM}}(t)\\) <strong>overestimates</strong> the cumulative incidence \\(F_k(t)\\), because it ignores the fact that subjects who fail from other causes are no longer at risk of failing from cause \\(k\\).</p>
                        <p>The correct nonparametric estimator of \\(F_k(t)\\) is the <strong>Aalen-Johansen estimator</strong>:</p>
                        \\[
                            \\hat{F}_k(t) = \\sum_{t_j \\leq t} \\hat{S}(t_j^-) \\cdot \\frac{d_{kj}}{n_j},
                        \\]
                        <p>where \\(\\hat{S}(t_j^-)\\) is the Kaplan-Meier estimate of the <em>overall</em> survival just before \\(t_j\\), \\(d_{kj}\\) is the number of cause-\\(k\\) events at \\(t_j\\), and \\(n_j\\) is the risk set size.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.5 (Non-Identifiability of Marginal Distributions)</div>
                    <div class="env-body">
                        <p>Given competing risks data \\((T, D)\\) alone, the marginal (latent) survival functions \\(S_k^{\\text{lat}}(t) = P(T^{(k)} > t)\\) are <strong>not identifiable</strong> without additional assumptions about the dependence structure among the latent failure times \\(T^{(1)}, \\ldots, T^{(K)}\\).</p>
                        <p>In particular, infinitely many joint distributions for \\((T^{(1)}, \\ldots, T^{(K)})\\) are compatible with the same observed \\((T, D)\\) distribution. Only the cause-specific hazards \\(h_k(t)\\) and the CIFs \\(F_k(t)\\) are identifiable.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Tsiatis, 1975)</div>
                    <div class="env-body">
                        <p>This non-identifiability result, due to Tsiatis (1975), has a profound implication: we cannot answer the question "what would the survival distribution for cardiac death look like if cancer were eliminated?" from competing risks data alone. Such a question requires an untestable assumption about the dependence between latent failure times. This is closely related to the fundamental problem of causal inference; we cannot observe a counterfactual world where one competing risk is removed.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch16-stacked-cif',
                    title: 'Stacked Cumulative Incidence Plot for Competing Risks',
                    description: 'Visualize how three competing risks partition the overall failure probability over time. Each cause has its own cause-specific hazard, and the CIFs stack to give the total failure probability.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 400,
                            scale: 40,
                            originX: 70,
                            originY: 350
                        });

                        var lambda1 = 0.08;
                        var lambda2 = 0.05;
                        var lambda3 = 0.03;

                        function computeCIF(tMax, steps, lam1, lam2, lam3) {
                            var dt = tMax / steps;
                            var result = [];
                            var cumH1 = 0, cumH2 = 0, cumH3 = 0;

                            for (var i = 0; i <= steps; i++) {
                                var t = i * dt;
                                var hAll = lam1 + lam2 + lam3;
                                var S = Math.exp(-hAll * t);

                                var F1 = (lam1 / hAll) * (1 - S);
                                var F2 = (lam2 / hAll) * (1 - S);
                                var F3 = (lam3 / hAll) * (1 - S);

                                result.push({ t: t, F1: F1, F2: F2, F3: F3, S: S });
                            }
                            return result;
                        }

                        function draw() {
                            viz.clear();

                            var xMax = 11;
                            var yMax = 8;
                            var tMax = xMax;
                            var ctx = viz.ctx;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= xMax; gx++) {
                                var sx = viz.originX + gx * viz.scale;
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = 0; gy <= yMax; gy++) {
                                var sy = viz.originY - gy * viz.scale;
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.width - 10, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.originX, 10); ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 2; tx <= xMax; tx += 2) {
                                ctx.fillText(tx, viz.originX + tx * viz.scale, viz.originY + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            var yLabels = [0.2, 0.4, 0.6, 0.8, 1.0];
                            for (var yi = 0; yi < yLabels.length; yi++) {
                                var yv = yLabels[yi];
                                var yScale = yv * yMax;
                                ctx.fillText(yv.toFixed(1), viz.originX - 6, viz.originY - yScale * viz.scale);
                            }

                            var data = computeCIF(tMax, 500, lambda1, lambda2, lambda3);

                            // Shade the stacked CIF areas
                            // Layer 1: Cause 1 (from 0 to F1)
                            ctx.fillStyle = viz.colors.blue + '55';
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, viz.originY);
                            for (var i = 0; i < data.length; i++) {
                                var px = viz.originX + data[i].t * viz.scale;
                                var py = viz.originY - data[i].F1 * yMax * viz.scale;
                                ctx.lineTo(px, py);
                            }
                            ctx.lineTo(viz.originX + data[data.length - 1].t * viz.scale, viz.originY);
                            ctx.closePath();
                            ctx.fill();

                            // Layer 2: Cause 2 (from F1 to F1+F2)
                            ctx.fillStyle = viz.colors.orange + '55';
                            ctx.beginPath();
                            for (var i2 = 0; i2 < data.length; i2++) {
                                var px2 = viz.originX + data[i2].t * viz.scale;
                                var py2 = viz.originY - data[i2].F1 * yMax * viz.scale;
                                i2 === 0 ? ctx.moveTo(px2, py2) : ctx.lineTo(px2, py2);
                            }
                            for (var j2 = data.length - 1; j2 >= 0; j2--) {
                                var px3 = viz.originX + data[j2].t * viz.scale;
                                var py3 = viz.originY - (data[j2].F1 + data[j2].F2) * yMax * viz.scale;
                                ctx.lineTo(px3, py3);
                            }
                            ctx.closePath();
                            ctx.fill();

                            // Layer 3: Cause 3 (from F1+F2 to F1+F2+F3)
                            ctx.fillStyle = viz.colors.green + '55';
                            ctx.beginPath();
                            for (var i3 = 0; i3 < data.length; i3++) {
                                var px4 = viz.originX + data[i3].t * viz.scale;
                                var py4 = viz.originY - (data[i3].F1 + data[i3].F2) * yMax * viz.scale;
                                i3 === 0 ? ctx.moveTo(px4, py4) : ctx.lineTo(px4, py4);
                            }
                            for (var j3 = data.length - 1; j3 >= 0; j3--) {
                                var px5 = viz.originX + data[j3].t * viz.scale;
                                var py5 = viz.originY - (data[j3].F1 + data[j3].F2 + data[j3].F3) * yMax * viz.scale;
                                ctx.lineTo(px5, py5);
                            }
                            ctx.closePath();
                            ctx.fill();

                            // Boundary lines for each CIF
                            var lineData = [
                                { key: 'F1', color: viz.colors.blue },
                                { key: 'F1F2', color: viz.colors.orange },
                                { key: 'total', color: viz.colors.green }
                            ];

                            // CIF1 boundary
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var a = 0; a < data.length; a++) {
                                var pxa = viz.originX + data[a].t * viz.scale;
                                var pya = viz.originY - data[a].F1 * yMax * viz.scale;
                                a === 0 ? ctx.moveTo(pxa, pya) : ctx.lineTo(pxa, pya);
                            }
                            ctx.stroke();

                            // CIF1 + CIF2 boundary
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var b = 0; b < data.length; b++) {
                                var pxb = viz.originX + data[b].t * viz.scale;
                                var pyb = viz.originY - (data[b].F1 + data[b].F2) * yMax * viz.scale;
                                b === 0 ? ctx.moveTo(pxb, pyb) : ctx.lineTo(pxb, pyb);
                            }
                            ctx.stroke();

                            // Total failure boundary
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var c = 0; c < data.length; c++) {
                                var pxc = viz.originX + data[c].t * viz.scale;
                                var pyc = viz.originY - (data[c].F1 + data[c].F2 + data[c].F3) * yMax * viz.scale;
                                c === 0 ? ctx.moveTo(pxc, pyc) : ctx.lineTo(pxc, pyc);
                            }
                            ctx.stroke();

                            // 1.0 reference line
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 0.5;
                            ctx.setLineDash([2, 4]);
                            var oneY = viz.originY - 1.0 * yMax * viz.scale;
                            ctx.beginPath(); ctx.moveTo(viz.originX, oneY); ctx.lineTo(viz.width - 10, oneY); ctx.stroke();
                            ctx.setLineDash([]);

                            // Legend
                            var legX = viz.width - 185;
                            var legY = 25;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';

                            ctx.fillStyle = viz.colors.blue + '55';
                            ctx.fillRect(legX, legY - 5, 14, 10);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1.5;
                            ctx.strokeRect(legX, legY - 5, 14, 10);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Cause 1 (h=' + lambda1.toFixed(2) + ')', legX + 20, legY);

                            ctx.fillStyle = viz.colors.orange + '55';
                            ctx.fillRect(legX, legY + 15, 14, 10);
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                            ctx.strokeRect(legX, legY + 15, 14, 10);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Cause 2 (h=' + lambda2.toFixed(2) + ')', legX + 20, legY + 20);

                            ctx.fillStyle = viz.colors.green + '55';
                            ctx.fillRect(legX, legY + 35, 14, 10);
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1.5;
                            ctx.strokeRect(legX, legY + 35, 14, 10);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('Cause 3 (h=' + lambda3.toFixed(2) + ')', legX + 20, legY + 40);

                            // Remaining survival
                            var lastData = data[data.length - 1];
                            var totalCIF = lastData.F1 + lastData.F2 + lastData.F3;
                            viz.screenText('Surviving at t=' + tMax + ': ' + (lastData.S * 100).toFixed(1) + '%',
                                viz.width / 2, viz.height - 28, viz.colors.teal, 12, 'center', 'bottom');

                            // Title
                            viz.screenText('Stacked Cumulative Incidence (Competing Risks)', viz.width / 2, 14, viz.colors.white, 13, 'center', 'top');
                            viz.screenText('Time t', viz.width / 2, viz.height - 8, viz.colors.text, 11, 'center', 'bottom');

                            // Y-axis label
                            ctx.save();
                            ctx.translate(14, viz.height / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Cumulative Incidence F_k(t)', 0, 0);
                            ctx.restore();
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Cause 1 hazard', 0.01, 0.30, lambda1, 0.01, function(val) {
                            lambda1 = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Cause 2 hazard', 0.01, 0.30, lambda2, 0.01, function(val) {
                            lambda2 = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Cause 3 hazard', 0.01, 0.30, lambda3, 0.01, function(val) {
                            lambda3 = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Suppose there are \\(K = 2\\) competing risks with constant cause-specific hazards \\(h_1\\) and \\(h_2\\). Show that the cumulative incidence for cause 1 is \\(F_1(t) = \\frac{h_1}{h_1 + h_2}(1 - e^{-(h_1 + h_2)t})\\), and verify that \\(F_1(\\infty) = h_1 / (h_1 + h_2) < 1\\).',
                    hint: 'Use the definition \\(F_1(t) = \\int_0^t h_1 S(u)\\,du\\) with \\(S(u) = e^{-(h_1 + h_2)u}\\).',
                    solution: 'The overall survival is \\(S(t) = \\exp(-(h_1 + h_2)t)\\). Therefore:\\[F_1(t) = \\int_0^t h_1 \\exp(-(h_1+h_2)u)\\,du = h_1 \\cdot \\frac{1 - \\exp(-(h_1+h_2)t)}{h_1 + h_2} = \\frac{h_1}{h_1+h_2}\\bigl(1 - e^{-(h_1+h_2)t}\\bigr).\\]As \\(t \\to \\infty\\), \\(e^{-(h_1+h_2)t} \\to 0\\), so \\(F_1(\\infty) = h_1/(h_1+h_2) < 1\\). This is the probability that a subject will eventually fail from cause 1 (rather than cause 2). For example, if \\(h_1 = 0.1\\) and \\(h_2 = 0.05\\), then \\(F_1(\\infty) = 2/3\\): two-thirds of subjects will eventually fail from cause 1. We can verify: \\(F_1(\\infty) + F_2(\\infty) = h_1/(h_1+h_2) + h_2/(h_1+h_2) = 1\\), confirming every subject eventually fails from exactly one cause.'
                },
                {
                    question: 'Explain why using the complement of the cause-specific Kaplan-Meier estimator (treating competing events as censoring) overestimates the cumulative incidence function. Provide a concrete numerical example.',
                    hint: 'Consider what happens to subjects who fail from competing causes: are they still "at risk" for cause 1 in the KM approach?',
                    solution: 'When we treat competing events as censoring for cause 1, the Kaplan-Meier estimator removes subjects who fail from other causes from the risk set, as if they were still potentially observable. This implicitly assumes that the censored-for-cause-1 subjects have the same future risk of cause-1 failure as those remaining. But subjects who have already failed from cause 2 cannot ever fail from cause 1, so the KM estimator artificially inflates the apparent risk. Numerical example: at time \\(t_1\\), 100 subjects are at risk, 5 fail from cause 1, 10 fail from cause 2. The KM approach treats 10 cause-2 failures as censored, giving a cause-1 failure probability of \\(5/100 = 0.05\\). The Aalen-Johansen approach gives the same value at \\(t_1\\). But at time \\(t_2\\), the KM risk set is \\(100 - 5 - 10 = 85\\), while the AJ approach uses the overall KM survival \\(\\hat{S}(t_1) = 85/100 = 0.85\\) to weight the cause-1 hazard increment. If 5 more fail from cause 1 at \\(t_2\\), KM gives \\(1 - (1-5/100)(1-5/85) = 1 - 0.95 \\times 0.941 = 0.106\\). The correct CIF is \\(0.05 + 0.85 \\times 5/85 = 0.05 + 0.05 = 0.10\\). The KM overestimates (0.106 vs 0.10), and the discrepancy grows with time and with the rate of competing events.'
                },
                {
                    question: 'In the competing risks framework with \\(K\\) causes, write the full likelihood for parametric cause-specific hazard models \\(h_k(t; \\theta_k)\\) given right-censored data \\(\\{(t_i, D_i)\\}\\). Show that it factors into \\(K\\) independent pieces, each resembling a standard survival likelihood.',
                    hint: 'Consider the contribution of each observation to the likelihood and group terms by cause.',
                    solution: 'The likelihood contribution of subject \\(i\\) is \\(L_i = \\prod_{k=1}^K h_k(t_i; \\theta_k)^{\\mathbb{1}(D_i = k)} \\cdot S(t_i) = \\prod_{k=1}^K h_k(t_i; \\theta_k)^{\\mathbb{1}(D_i = k)} \\cdot \\exp\\bigl(-\\sum_{k=1}^K H_k(t_i; \\theta_k)\\bigr)\\). The full likelihood is:\\[L = \\prod_{i=1}^n \\prod_{k=1}^K h_k(t_i; \\theta_k)^{\\mathbb{1}(D_i=k)} \\exp(-H_k(t_i; \\theta_k)).\\]If the parameter vectors \\(\\theta_1, \\ldots, \\theta_K\\) are distinct (no shared parameters), this factors as:\\[L = \\prod_{k=1}^K \\underbrace{\\prod_{i=1}^n h_k(t_i; \\theta_k)^{\\mathbb{1}(D_i=k)} \\exp(-H_k(t_i; \\theta_k))}_{L_k(\\theta_k)}.\\]Each factor \\(L_k\\) has the form of a standard survival likelihood where cause-\\(k\\) events are "events" and everything else (censoring or other-cause failures) is treated as censoring. This factorization means we can fit each cause-specific model separately, which greatly simplifies computation.'
                }
            ]
        },

        // ============================================================
        // SECTION 6: Fine-Gray Subdistribution Hazard Model
        // ============================================================
        {
            id: 'ch16-sec06',
            title: 'Fine-Gray Subdistribution Hazard Model',
            content: `
                <h2>Fine-Gray Subdistribution Hazard Model</h2>

                <p>The cause-specific hazard framework (Section 5) models the instantaneous rate of failure among those still at risk, which is useful for understanding <em>etiology</em> (what causes events). However, for <em>prediction</em> of the cumulative incidence of a specific cause, the cause-specific hazard model has a limitation: the CIF does not have a simple one-to-one relationship with any single cause-specific hazard because it depends on <em>all</em> cause-specific hazards.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.11 (Subdistribution Hazard)</div>
                    <div class="env-body">
                        <p>The <strong>subdistribution hazard</strong> for cause \\(k\\), introduced by Fine and Gray (1999), is defined as</p>
                        \\[
                            \\tilde{h}_k(t) = \\lim_{\\Delta t \\to 0} \\frac{P(t \\leq T < t + \\Delta t,\\; D = k \\mid T \\geq t \\text{ or } (T < t \\text{ and } D \\neq k))}{\\Delta t}.
                        \\]
                        <p>The conditioning set includes subjects who are still event-free at \\(t\\) <strong>and also</strong> subjects who have already failed from a competing cause. The latter group is "kept in the risk set" artificially. The subdistribution hazard is related to the CIF by</p>
                        \\[
                            \\tilde{h}_k(t) = -\\frac{d}{dt} \\log(1 - F_k(t)),
                        \\]
                        <p>which gives the direct relationship:</p>
                        \\[
                            F_k(t) = 1 - \\exp\\!\\left(-\\int_0^t \\tilde{h}_k(u)\\,du\\right) = 1 - \\exp(-\\tilde{H}_k(t)).
                        \\]
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why the Subdistribution Hazard?</div>
                    <div class="env-body">
                        <p>The key advantage of the Fine-Gray approach is the <strong>one-to-one link</strong> between the subdistribution hazard and the CIF. This means:</p>
                        <ul>
                            <li>A covariate that increases the subdistribution hazard \\(\\tilde{h}_k\\) directly increases the CIF \\(F_k(t)\\) at every time point.</li>
                            <li>This is <em>not</em> necessarily true for the cause-specific hazard: increasing \\(h_k\\) increases the CIF for cause \\(k\\) but also increases the overall hazard, which can have offsetting effects on the CIF.</li>
                        </ul>
                        <p>However, the subdistribution hazard has a less natural interpretation: it conditions on a risk set that includes subjects who have already experienced a competing event, which is biologically implausible.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.12 (Fine-Gray Regression Model)</div>
                    <div class="env-body">
                        <p>The <strong>Fine-Gray model</strong> for the subdistribution hazard of cause \\(k\\) is</p>
                        \\[
                            \\tilde{h}_k(t \\mid x) = \\tilde{h}_{k,0}(t) \\exp(\\gamma^\\top x),
                        \\]
                        <p>where \\(\\tilde{h}_{k,0}(t)\\) is an unspecified baseline subdistribution hazard and \\(\\gamma\\) is the regression coefficient vector. The model implies a direct regression on the CIF:</p>
                        \\[
                            F_k(t \\mid x) = 1 - \\bigl(1 - F_{k,0}(t)\\bigr)^{\\exp(\\gamma^\\top x)},
                        \\]
                        <p>where \\(F_{k,0}(t)\\) is the baseline CIF. This ensures that \\(F_k(t \\mid x)\\) is a proper subdistribution function for each \\(x\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 16.6 (Cause-Specific vs. Subdistribution: Effect Direction)</div>
                    <div class="env-body">
                        <p>It is possible for a covariate to have opposite signs in the cause-specific hazard model and the Fine-Gray model for the same cause. Specifically:</p>
                        <ul>
                            <li>A covariate that increases \\(h_k\\) (cause-specific hazard for cause \\(k\\)) may also increase competing hazards \\(h_j\\) for \\(j \\neq k\\) so strongly that the net effect on \\(F_k(t)\\) is negative; in this case \\(\\gamma_k < 0\\) even though \\(\\beta_k > 0\\).</li>
                            <li>Conversely, a covariate that decreases \\(h_k\\) (\\(\\beta_k < 0\\)) could still increase \\(F_k(t)\\) if it decreases competing hazards even more, leading to \\(\\gamma_k > 0\\).</li>
                        </ul>
                        <p>This is not a contradiction but reflects the fact that the two models answer different questions: the cause-specific model asks "among those alive, who fails from cause \\(k\\)?", while Fine-Gray asks "what is the probability of cause-\\(k\\) failure by time \\(t\\)?"</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Practical Guidance)</div>
                    <div class="env-body">
                        <p><strong>When to use which model:</strong></p>
                        <table style="width:100%; border-collapse:collapse; margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="text-align:left; padding:4px;">Goal</th>
                                <th style="text-align:left; padding:4px;">Recommended Model</th>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Understanding biological/etiological effects</td>
                                <td style="padding:4px;">Cause-specific hazard (Cox for each cause)</td>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Predicting cumulative incidence / absolute risk</td>
                                <td style="padding:4px;">Fine-Gray subdistribution hazard</td>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Hypothesis testing about covariate effects</td>
                                <td style="padding:4px;">Both (report both; they answer different questions)</td>
                            </tr>
                            <tr>
                                <td style="padding:4px;">Health economic modeling / cost-effectiveness</td>
                                <td style="padding:4px;">Parametric cause-specific or Fine-Gray, depending on context</td>
                            </tr>
                        </table>
                        <p>Best practice in applied work: fit <em>both</em> cause-specific hazard models and the Fine-Gray model, and compare the results. If the sign and magnitude of effects agree, the conclusions are robust. If they disagree, the disagreement itself is informative and should be discussed.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 16.4 (Bone Marrow Transplant)</div>
                    <div class="env-body">
                        <p>In a bone marrow transplant study, patients may experience relapse (cause 1) or treatment-related mortality (TRM, cause 2). A risk factor is donor type (matched sibling vs. unrelated donor).</p>
                        <p>Results from fitting both models:</p>
                        <table style="width:100%; border-collapse:collapse; margin:8px 0;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="text-align:left; padding:4px;">Model</th>
                                <th style="text-align:center; padding:4px;">Relapse HR/SHR</th>
                                <th style="text-align:center; padding:4px;">TRM HR/SHR</th>
                            </tr>
                            <tr style="border-bottom:1px solid #1a1a40;">
                                <td style="padding:4px;">Cause-specific (Cox)</td>
                                <td style="text-align:center; padding:4px;">0.72 (p=0.03)</td>
                                <td style="text-align:center; padding:4px;">1.85 (p=0.001)</td>
                            </tr>
                            <tr>
                                <td style="padding:4px;">Fine-Gray</td>
                                <td style="text-align:center; padding:4px;">0.58 (p=0.005)</td>
                                <td style="text-align:center; padding:4px;">1.62 (p=0.008)</td>
                            </tr>
                        </table>
                        <p>Unrelated donors reduce the cause-specific hazard of relapse (stronger graft-vs-leukemia effect) but increase TRM. Both models agree on direction, but the Fine-Gray relapse SHR (0.58) is more extreme than the cause-specific HR (0.72) because the higher TRM among unrelated-donor recipients further reduces the cumulative incidence of relapse (fewer subjects alive to relapse).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that the subdistribution hazard \\(\\tilde{h}_k(t)\\) satisfies \\(\\tilde{h}_k(t) = h_k(t) \\cdot S(t) / (1 - F_k(t))\\), where \\(h_k(t)\\) is the cause-specific hazard, \\(S(t)\\) is the overall survival, and \\(F_k(t)\\) is the CIF for cause \\(k\\).',
                    hint: 'Use the definition \\(\\tilde{h}_k(t) = -d \\log(1 - F_k(t))/dt\\) and the fact that \\(dF_k(t)/dt = h_k(t) S(t)\\).',
                    solution: 'From the definition, \\(\\tilde{h}_k(t) = -\\frac{d}{dt}\\log(1 - F_k(t)) = \\frac{F_k\'(t)}{1 - F_k(t)}\\). Now, \\(F_k\'(t) = \\frac{d}{dt}\\int_0^t h_k(u) S(u)\\,du = h_k(t) S(t)\\) by the fundamental theorem of calculus. Substituting: \\(\\tilde{h}_k(t) = \\frac{h_k(t) S(t)}{1 - F_k(t)}\\). Since \\(S(t) \\leq 1 - F_k(t)\\) (because \\(1 - F_k(t) = S(t) + \\sum_{j \\neq k} F_j(t) \\geq S(t)\\)), we have \\(\\tilde{h}_k(t) \\leq h_k(t)\\) always. Equality holds when there is only one cause (\\(K = 1\\)), since then \\(F_1(t) = 1 - S(t)\\) and \\(\\tilde{h}_1 = h_1 S / S = h_1\\). With multiple causes, the subdistribution hazard is attenuated relative to the cause-specific hazard by the factor \\(S(t)/(1-F_k(t))\\), which accounts for the "dilution" of the risk set by subjects who have failed from competing causes.'
                },
                {
                    question: 'In a competing risks study with 2 causes, suppose a treatment (\\(x = 1\\) vs. \\(x = 0\\)) has cause-specific hazard ratios \\(\\text{HR}_1 = 2.0\\) (doubles hazard for cause 1) and \\(\\text{HR}_2 = 0.3\\) (reduces hazard for cause 2 by 70%). Using exponential cause-specific hazard models with baseline hazards \\(h_{1,0} = 0.05\\) and \\(h_{2,0} = 0.10\\), compute the CIF for cause 1 at \\(t = 10\\) for both treatment groups and explain whether the Fine-Gray subdistribution hazard ratio for cause 1 would be greater or less than 2.0.',
                    hint: 'Compute the CIF using \\(F_1(t) = \\frac{h_1}{h_1 + h_2}(1 - e^{-(h_1+h_2)t})\\) for each treatment group.',
                    solution: 'For the control group (\\(x = 0\\)): \\(h_1 = 0.05\\), \\(h_2 = 0.10\\), \\(h = 0.15\\). \\(F_1(10) = \\frac{0.05}{0.15}(1 - e^{-1.5}) = 0.333 \\times 0.777 = 0.259\\). For the treatment group (\\(x = 1\\)): \\(h_1 = 0.05 \\times 2.0 = 0.10\\), \\(h_2 = 0.10 \\times 0.3 = 0.03\\), \\(h = 0.13\\). \\(F_1(10) = \\frac{0.10}{0.13}(1 - e^{-1.3}) = 0.769 \\times 0.727 = 0.559\\). The ratio of CIFs at \\(t = 10\\) is \\(0.559 / 0.259 = 2.16\\), which is greater than the cause-specific HR of 2.0. The treatment both doubles the cause-1 hazard and reduces the cause-2 hazard, leaving more subjects alive to experience cause 1. Therefore, the Fine-Gray subdistribution hazard ratio for cause 1 would be greater than 2.0, because the treatment not only increases the rate of cause-1 events but also removes the competing cause-2 events that would have prevented subjects from experiencing cause 1.'
                }
            ]
        }
    ]
});
