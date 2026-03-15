window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch19',
    number: 19,
    title: 'Model Diagnostics & Resampling',
    subtitle: 'Validating Models Through Resampling',
    sections: [
        // ============================================================
        // SECTION 1: Unified Residual Diagnostics Across Model Classes
        // ============================================================
        {
            id: 'ch19-sec01',
            title: 'Unified Residual Diagnostics Across Model Classes',
            content: `
<div class="bridge-block chapter-opening">
<p><strong>From Fitting to Checking.</strong> The preceding chapters developed a wide array of statistical models, from linear regression through GLMs, mixed effects models, survival models, GAMs, and more. A model is only as trustworthy as the evidence supporting its assumptions. This chapter provides a unified toolkit for diagnosing model adequacy and for using resampling methods to validate inferential conclusions without relying on asymptotic approximations.</p>
</div>

<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> We begin with residual diagnostics that apply across model classes: residuals versus fitted values, scale-location plots, normal Q-Q plots, and leverage diagnostics. Although these tools originated in the linear regression setting, their generalizations to GLMs and beyond are essential for responsible modeling.</p>
</div>

<h2>1 &mdash; Types of Residuals</h2>

<h3>1.1 Raw Residuals</h3>

<p>For any model with fitted values \\(\\hat{\\mu}_i = \\hat{E}[Y_i]\\), the <em>raw residual</em> (or response residual) is simply</p>
\\[
e_i = y_i - \\hat{\\mu}_i.
\\]
<p>In ordinary linear regression, raw residuals have desirable properties when the model is correct: they are mean-zero and approximately uncorrelated. However, in GLMs and other model classes, raw residuals can be misleading because the variance of \\(Y_i\\) depends on \\(\\mu_i\\).</p>

<h3>1.2 Pearson Residuals</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.1 (Pearson Residual)</div>
<div class="env-body"><p>The Pearson residual for observation \\(i\\) is
\\[
r_i^P = \\frac{y_i - \\hat{\\mu}_i}{\\sqrt{\\widehat{\\mathrm{Var}}(Y_i)}},
\\]
where \\(\\widehat{\\mathrm{Var}}(Y_i)\\) is the estimated variance function evaluated at the fitted value. For a GLM with variance function \\(V(\\mu)\\) and dispersion \\(\\phi\\), this becomes \\(r_i^P = (y_i - \\hat{\\mu}_i) / \\sqrt{\\phi\\, V(\\hat{\\mu}_i)}\\).</p></div>
</div>

<p>Pearson residuals standardize by the expected variability, making them more comparable across observations with different fitted values. For Poisson regression with \\(V(\\mu) = \\mu\\), the Pearson residual is \\((y_i - \\hat{\\mu}_i)/\\sqrt{\\hat{\\mu}_i}\\).</p>

<h3>1.3 Deviance Residuals</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.2 (Deviance Residual)</div>
<div class="env-body"><p>The deviance residual is defined as
\\[
r_i^D = \\mathrm{sign}(y_i - \\hat{\\mu}_i) \\sqrt{d_i},
\\]
where \\(d_i\\) is the \\(i\\)-th component of the deviance, satisfying \\(D = \\sum_{i=1}^n d_i\\). For the normal linear model, \\(d_i = (y_i - \\hat{\\mu}_i)^2\\) and the deviance residual equals the raw residual.</p></div>
</div>

<p>Deviance residuals tend to be more nearly normally distributed than Pearson residuals, especially for discrete GLMs (logistic, Poisson), making Q-Q plots more interpretable.</p>

<h3>1.4 Quantile Residuals</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.3 (Randomized Quantile Residual)</div>
<div class="env-body"><p>For a model with CDF \\(F(y_i \\mid \\hat{\\theta}_i)\\), the quantile residual is
\\[
r_i^Q = \\Phi^{-1}\\bigl(F(y_i \\mid \\hat{\\theta}_i)\\bigr),
\\]
where \\(\\Phi^{-1}\\) is the standard normal quantile function. For discrete distributions, randomization within the probability mass at \\(y_i\\) ensures exact normality under the true model (Dunn and Smyth, 1996).</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Remark 19.1</div>
<div class="env-body"><p>Quantile residuals are the most broadly applicable residual type. They work for any parametric model class (normal, Poisson, binomial, negative binomial, zero-inflated, etc.) and always produce standard normal residuals when the model is correct. This makes them the gold standard for Q-Q-based diagnostics.</p></div>
</div>

<h2>2 &mdash; The Four-Panel Diagnostic Display</h2>

<p>The classical diagnostic display consists of four plots, each targeting a specific assumption:</p>

<ol>
<li><strong>Residuals vs. Fitted Values.</strong> Checks the mean-zero assumption and detects nonlinearity. A systematic pattern (curvature, funnel shape) indicates model misspecification.</li>
<li><strong>Scale-Location Plot.</strong> Plots \\(\\sqrt{|r_i|}\\) against \\(\\hat{\\mu}_i\\). A flat loess line suggests constant variance (homoscedasticity); an increasing trend indicates heteroscedasticity.</li>
<li><strong>Normal Q-Q Plot.</strong> Compares ordered residuals to theoretical normal quantiles. Departures from the 45-degree line indicate non-normality (heavy tails, skewness).</li>
<li><strong>Residuals vs. Leverage.</strong> Identifies influential observations by combining residual magnitude with leverage \\(h_{ii}\\). Cook's distance contours highlight points that exert disproportionate influence on the fit.</li>
</ol>

<div class="env-block example">
<div class="env-title">Example 19.1 (Interpreting Residual Patterns)</div>
<div class="env-body">
<p>Consider a Poisson regression of species counts on habitat area. If the residuals-vs-fitted plot shows a fan shape (increasing spread with \\(\\hat{\\mu}\\)), Pearson residuals may still exhibit this pattern because of overdispersion. Switching to deviance or quantile residuals, or refitting with a negative binomial model, can resolve the issue. If the Q-Q plot shows right-skew even with quantile residuals, the variance function itself may be misspecified.</p>
</div>
</div>

<h2>3 &mdash; Generalization to GLMs and Beyond</h2>

<p>In the linear model \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}\\), the hat matrix \\(\\mathbf{H} = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\) gives leverage values \\(h_{ii}\\) that determine how much each observation influences its own fitted value. For GLMs, an analogous <em>generalized hat matrix</em> arises from the weighted least-squares representation of IRLS:</p>
\\[
\\mathbf{H}_W = \\mathbf{W}^{1/2}\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{W}\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{W}^{1/2},
\\]
<p>where \\(\\mathbf{W}\\) is the diagonal weight matrix from the final IRLS iteration. The diagonal entries \\(h_{ii}\\) still lie in \\([1/n, 1]\\) and sum to \\(p\\), the number of parameters.</p>

<div class="env-block theorem">
<div class="env-title">Theorem 19.1 (Leverage Bounds)</div>
<div class="env-body"><p>For any linear model or GLM with \\(p\\) parameters and \\(n\\) observations:
\\[
\\frac{1}{n} \\leq h_{ii} \\leq 1, \\quad \\sum_{i=1}^n h_{ii} = p.
\\]
The average leverage is \\(\\bar{h} = p/n\\). Observations with \\(h_{ii} > 2p/n\\) are conventionally flagged as high-leverage points.</p></div>
</div>
`,
            visualizations: [
                {
                    id: 'ch19-residual-panel',
                    title: 'Four-Panel Residual Diagnostics',
                    description: 'Interactive residual diagnostic display showing residuals vs fitted, scale-location, Q-Q plot, and leverage plot. Toggle between well-specified and misspecified models.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 520, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = 560, H = 520;
                        var pw = W / 2 - 40, ph = H / 2 - 50;
                        var scenario = { value: 0 };

                        function generateData(type) {
                            var n = 60;
                            var x = [], y = [], fitted = [], resid = [], leverage = [];
                            var i, xm, sxx, sxy, b1, b0;
                            if (type === 0) {
                                for (i = 0; i < n; i++) {
                                    x[i] = 0.5 + 4.5 * Math.random();
                                    y[i] = 2 + 1.5 * x[i] + VizEngine.randomNormal(0, 1);
                                }
                            } else if (type === 1) {
                                for (i = 0; i < n; i++) {
                                    x[i] = 0.5 + 4.5 * Math.random();
                                    y[i] = 2 + 0.5 * x[i] + 0.4 * x[i] * x[i] + VizEngine.randomNormal(0, 1);
                                }
                            } else {
                                for (i = 0; i < n; i++) {
                                    x[i] = 0.5 + 4.5 * Math.random();
                                    var sd = 0.3 + 0.5 * x[i];
                                    y[i] = 2 + 1.5 * x[i] + VizEngine.randomNormal(0, sd);
                                }
                            }
                            xm = VizEngine.mean(x);
                            sxx = 0;
                            for (i = 0; i < n; i++) sxx += (x[i] - xm) * (x[i] - xm);
                            sxy = 0;
                            var ym = VizEngine.mean(y);
                            for (i = 0; i < n; i++) sxy += (x[i] - xm) * (y[i] - ym);
                            b1 = sxy / sxx;
                            b0 = ym - b1 * xm;
                            for (i = 0; i < n; i++) {
                                fitted[i] = b0 + b1 * x[i];
                                resid[i] = y[i] - fitted[i];
                                leverage[i] = 1.0 / n + (x[i] - xm) * (x[i] - xm) / sxx;
                            }
                            return { x: x, y: y, fitted: fitted, resid: resid, leverage: leverage, n: n };
                        }

                        var data = generateData(0);

                        function invNormalApprox(p) {
                            var a1 = -3.969683028665376e+01, a2 = 2.209460984245205e+02;
                            var a3 = -2.759285104469687e+02, a4 = 1.383577518672690e+02;
                            var a5 = -3.066479806614716e+01, a6 = 2.506628277459239e+00;
                            var b1 = -5.447609879822406e+01, b2 = 1.615858368580409e+02;
                            var b3 = -1.556989798598866e+02, b4 = 6.680131188771972e+01;
                            var b5 = -1.328068155288572e+01;
                            var c1 = -7.784894002430293e-03, c2 = -3.223964580411365e-01;
                            var c3 = -2.400758277161838e+00, c4 = -2.549732539343734e+00;
                            var c5 = 4.374664141464968e+00, c6 = 2.938163982698783e+00;
                            var d1 = 7.784695709041462e-03, d2 = 3.224671290700398e-01;
                            var d3 = 2.445134137142996e+00, d4 = 3.754408661907416e+00;
                            var pLow = 0.02425;
                            if (p < pLow) {
                                var q = Math.sqrt(-2 * Math.log(p));
                                return (((((c1*q+c2)*q+c3)*q+c4)*q+c5)*q+c6) / ((((d1*q+d2)*q+d3)*q+d4)*q+1);
                            } else if (p <= 1 - pLow) {
                                var q2 = p - 0.5, r = q2 * q2;
                                return (((((a1*r+a2)*r+a3)*r+a4)*r+a5)*r+a6)*q2 / (((((b1*r+b2)*r+b3)*r+b4)*r+b5)*r+1);
                            } else {
                                var q3 = Math.sqrt(-2 * Math.log(1 - p));
                                return -(((((c1*q3+c2)*q3+c3)*q3+c4)*q3+c5)*q3+c6) / ((((d1*q3+d2)*q3+d3)*q3+d4)*q3+1);
                            }
                        }

                        function drawPanel(ox, oy, title, xArr, yArr, xLabel, yLabel, showZeroLine, showQQLine) {
                            ctx.save();
                            ctx.fillStyle = '#111133';
                            ctx.fillRect(ox, oy, pw, ph);
                            ctx.strokeStyle = '#333366';
                            ctx.lineWidth = 1;
                            ctx.strokeRect(ox, oy, pw, ph);

                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(title, ox + pw / 2, oy + 14);

                            var margin = 30;
                            var plotW = pw - 2 * margin;
                            var plotH = ph - 2 * margin - 10;
                            var plotX = ox + margin;
                            var plotY = oy + margin + 10;

                            var xMin = Math.min.apply(null, xArr);
                            var xMax = Math.max.apply(null, xArr);
                            var yMin = Math.min.apply(null, yArr);
                            var yMax = Math.max.apply(null, yArr);
                            var xPad = (xMax - xMin) * 0.08 || 1;
                            var yPad = (yMax - yMin) * 0.08 || 1;
                            xMin -= xPad; xMax += xPad;
                            yMin -= yPad; yMax += yPad;

                            function toSx(v) { return plotX + (v - xMin) / (xMax - xMin) * plotW; }
                            function toSy(v) { return plotY + plotH - (v - yMin) / (yMax - yMin) * plotH; }

                            ctx.strokeStyle = '#2a2a5a';
                            ctx.lineWidth = 0.5;
                            if (showZeroLine && yMin <= 0 && yMax >= 0) {
                                var zy = toSy(0);
                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = '#f0883e';
                                ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(plotX, zy); ctx.lineTo(plotX + plotW, zy); ctx.stroke();
                                ctx.setLineDash([]);
                            }
                            if (showQQLine) {
                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = '#f0883e';
                                ctx.lineWidth = 1;
                                var qs = yArr.slice().sort(function(a, b) { return a - b; });
                                var q25y = qs[Math.floor(qs.length * 0.25)];
                                var q75y = qs[Math.floor(qs.length * 0.75)];
                                var xs = xArr.slice().sort(function(a, b) { return a - b; });
                                var q25x = xs[Math.floor(xs.length * 0.25)];
                                var q75x = xs[Math.floor(xs.length * 0.75)];
                                var slope = (q75y - q25y) / (q75x - q25x);
                                var inter = q25y - slope * q25x;
                                ctx.beginPath();
                                ctx.moveTo(toSx(xMin), toSy(slope * xMin + inter));
                                ctx.lineTo(toSx(xMax), toSy(slope * xMax + inter));
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            ctx.fillStyle = '#8b949e';
                            ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(xLabel, ox + pw / 2, oy + ph - 4);
                            ctx.save();
                            ctx.translate(ox + 8, oy + ph / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText(yLabel, 0, 0);
                            ctx.restore();

                            for (var i = 0; i < xArr.length; i++) {
                                var sx = toSx(xArr[i]);
                                var sy = toSy(yArr[i]);
                                if (sx < plotX || sx > plotX + plotW || sy < plotY || sy > plotY + plotH) continue;
                                ctx.fillStyle = '#58a6ff88';
                                ctx.beginPath();
                                ctx.arc(sx, sy, 3, 0, Math.PI * 2);
                                ctx.fill();
                            }
                            ctx.restore();
                        }

                        function draw() {
                            viz.clear();
                            var d = data;
                            var sortedResid = d.resid.slice().sort(function(a, b) { return a - b; });
                            var sqrtAbsResid = d.resid.map(function(r) { return Math.sqrt(Math.abs(r)); });

                            var theorQ = [];
                            for (var i = 0; i < d.n; i++) {
                                theorQ[i] = invNormalApprox((i + 0.5) / d.n);
                            }

                            var labels = ['Well-Specified Linear', 'Nonlinearity (Quadratic)', 'Heteroscedasticity'];
                            ctx.fillStyle = '#e0e0e0';
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Diagnostic Panels: ' + labels[scenario.value], W / 2, 16);

                            drawPanel(15, 28, 'Residuals vs Fitted', d.fitted, d.resid, 'Fitted', 'Residuals', true, false);
                            drawPanel(W / 2 + 5, 28, 'Scale-Location', d.fitted, sqrtAbsResid, 'Fitted', '\u221A|resid|', false, false);
                            drawPanel(15, H / 2 + 8, 'Normal Q-Q', theorQ, sortedResid, 'Theoretical', 'Sample', false, true);
                            drawPanel(W / 2 + 5, H / 2 + 8, 'Residuals vs Leverage', d.leverage, d.resid, 'Leverage', 'Residuals', true, false);
                        }

                        VizEngine.createButton(controls, 'Well-Specified', function() {
                            scenario.value = 0; data = generateData(0); draw();
                        });
                        VizEngine.createButton(controls, 'Nonlinearity', function() {
                            scenario.value = 1; data = generateData(1); draw();
                        });
                        VizEngine.createButton(controls, 'Heteroscedastic', function() {
                            scenario.value = 2; data = generateData(2); draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a Poisson regression, the Pearson residual for observation \\(i\\) is \\(r_i^P = (y_i - \\hat{\\mu}_i)/\\sqrt{\\hat{\\mu}_i}\\). If the model is correct, what is the approximate distribution of \\(\\sum_{i=1}^n (r_i^P)^2\\)? How does this relate to the goodness-of-fit test?',
                    hint: 'Think about the chi-squared approximation for the Pearson statistic.',
                    solution: 'Under the correct Poisson model, each \\(r_i^P\\) is approximately standard normal for large \\(\\hat{\\mu}_i\\), so \\(X^2 = \\sum_{i=1}^n (r_i^P)^2\\) is approximately \\(\\chi^2_{n-p}\\), where \\(p\\) is the number of estimated parameters. This is the Pearson goodness-of-fit statistic. A value of \\(X^2\\) much larger than \\(n - p\\) suggests lack of fit (often due to overdispersion). The ratio \\(X^2/(n-p)\\) estimates the dispersion parameter, which equals 1 for a correctly specified Poisson model.'
                },
                {
                    question: 'Explain why deviance residuals are often preferred over Pearson residuals for Q-Q plots in logistic regression. What property of deviance residuals makes the Q-Q plot more interpretable?',
                    hint: 'Consider the distribution of residuals for binary data.',
                    solution: 'For binary logistic regression, the Pearson residual \\(r_i^P = (y_i - \\hat{p}_i)/\\sqrt{\\hat{p}_i(1-\\hat{p}_i)}\\) can only take two values for each fitted probability (one for \\(y_i = 0\\) and one for \\(y_i = 1\\)), producing a distinctly non-normal distribution even when the model is correct. Deviance residuals \\(r_i^D = \\mathrm{sign}(y_i - \\hat{p}_i)\\sqrt{-2[y_i \\log \\hat{p}_i + (1-y_i)\\log(1-\\hat{p}_i)]}\\) have a distribution closer to \\(N(0,1)\\) because the deviance transformation is variance-stabilizing. Even better, randomized quantile residuals achieve exact normality by construction. The closer a residual type is to normality under the true model, the more sensitive the Q-Q plot becomes for detecting genuine departures.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Influence Diagnostics for Complex Models
        // ============================================================
        {
            id: 'ch19-sec02',
            title: 'Influence Diagnostics for Complex Models',
            content: `
<h2>4 &mdash; Cook's Distance and DFFITS</h2>

<h3>4.1 Cook's Distance</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.4 (Cook's Distance)</div>
<div class="env-body"><p>Cook's distance for observation \\(i\\) measures the aggregate influence of deleting observation \\(i\\) on all fitted values:
\\[
D_i = \\frac{(\\hat{\\boldsymbol{\\mu}} - \\hat{\\boldsymbol{\\mu}}_{(i)})^\\top (\\hat{\\boldsymbol{\\mu}} - \\hat{\\boldsymbol{\\mu}}_{(i)})}{p\\,\\hat{\\sigma}^2},
\\]
where \\(\\hat{\\boldsymbol{\\mu}}_{(i)}\\) denotes the vector of fitted values from the model fit with observation \\(i\\) deleted. For ordinary linear regression, this simplifies to
\\[
D_i = \\frac{r_i^2}{p} \\cdot \\frac{h_{ii}}{(1 - h_{ii})^2},
\\]
where \\(r_i\\) is the internally studentized residual and \\(h_{ii}\\) is the leverage.</p></div>
</div>

<p>Cook's distance decomposes into two factors: (1) the squared residual \\(r_i^2\\), measuring how poorly the model fits observation \\(i\\), and (2) the leverage ratio \\(h_{ii}/(1 - h_{ii})^2\\), measuring how much potential influence the observation has due to its position in the predictor space. An observation needs both a large residual and high leverage to be truly influential.</p>

<div class="env-block remark">
<div class="env-title">Remark 19.2 (Rules of Thumb)</div>
<div class="env-body"><p>Common cutoffs for flagging influential observations include \\(D_i > 4/n\\), \\(D_i > 1\\), or \\(D_i > F_{p, n-p, 0.50}\\) (the median of the \\(F\\) distribution). The \\(4/n\\) rule is the most commonly used in practice, though it can be overly sensitive in large samples.</p></div>
</div>

<h3>4.2 DFFITS and DFBETAS</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.5 (DFFITS)</div>
<div class="env-body"><p>The DFFITS statistic measures the influence of observation \\(i\\) on its own fitted value:
\\[
\\mathrm{DFFITS}_i = \\frac{\\hat{y}_i - \\hat{y}_{i(i)}}{\\hat{\\sigma}_{(i)} \\sqrt{h_{ii}}} = r_i^* \\sqrt{\\frac{h_{ii}}{1 - h_{ii}}},
\\]
where \\(r_i^*\\) is the externally studentized residual and \\(\\hat{\\sigma}_{(i)}\\) is the residual standard error from the leave-one-out fit. Observations with \\(|\\mathrm{DFFITS}_i| > 2\\sqrt{p/n}\\) are flagged.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition 19.6 (DFBETAS)</div>
<div class="env-body"><p>DFBETAS quantifies the influence of observation \\(i\\) on each individual regression coefficient:
\\[
\\mathrm{DFBETAS}_{j,i} = \\frac{\\hat{\\beta}_j - \\hat{\\beta}_{j(i)}}{\\hat{\\sigma}_{(i)} \\sqrt{(\\mathbf{X}^\\top\\mathbf{X})^{-1}_{jj}}}.
\\]
The cutoff is \\(|\\mathrm{DFBETAS}_{j,i}| > 2/\\sqrt{n}\\).</p></div>
</div>

<h2>5 &mdash; Influence in GLMs and Mixed Models</h2>

<h3>5.1 One-Step Approximations</h3>

<p>For GLMs, exact leave-one-out refitting is computationally feasible for moderate \\(n\\), but the one-step Newton-Raphson approximation is often preferred. Writing the GLM score contribution of observation \\(i\\) as \\(\\mathbf{u}_i\\), the approximate change in \\(\\hat{\\boldsymbol{\\beta}}\\) when deleting observation \\(i\\) is</p>
\\[
\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)} \\approx (\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X})^{-1} \\mathbf{x}_i \\frac{r_i^P}{1 - h_{ii}},
\\]
<p>which generalizes the linear model formula through the IRLS weight matrix \\(\\mathbf{W}\\).</p>

<h3>5.2 Influence in Mixed Effects Models</h3>

<p>For linear mixed models \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{Z}\\mathbf{b} + \\boldsymbol{\\varepsilon}\\), influence diagnostics must consider the effect of deleting observation \\(i\\) (or cluster \\(j\\)) on both the fixed effects \\(\\hat{\\boldsymbol{\\beta}}\\) and the variance components \\(\\hat{\\sigma}^2, \\hat{\\boldsymbol{\\Sigma}}\\). Cluster-level deletion is typically more relevant than individual-observation deletion:</p>
\\[
D_j^{\\beta} = (\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(j)})^\\top \\widehat{\\mathrm{Cov}}(\\hat{\\boldsymbol{\\beta}})^{-1} (\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(j)}).
\\]

<div class="env-block warning">
<div class="env-title">Warning</div>
<div class="env-body"><p>In mixed models, deleting a single observation can change the BLUP of the entire random-effects vector. A high-leverage observation within a small cluster can be far more influential than an equally extreme observation in a large cluster, because the shrinkage estimator gives more weight to small-cluster data.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Proposition 19.2 (Studentized Residuals and the t-Distribution)</div>
<div class="env-body"><p>In the normal linear model with correct specification, the externally studentized residual
\\[
r_i^* = \\frac{e_i}{\\hat{\\sigma}_{(i)}\\sqrt{1 - h_{ii}}}
\\]
follows a \\(t_{n-p-1}\\) distribution exactly. This provides a formal test for outlier detection: reject "observation \\(i\\) is consistent with the model" if \\(|r_i^*| > t_{n-p-1, \\alpha/(2n)}\\) (Bonferroni-corrected for \\(n\\) tests).</p></div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that Cook\'s distance can be written as \\(D_i = \\frac{1}{p} r_i^2 \\frac{h_{ii}}{(1-h_{ii})^2}\\) where \\(r_i\\) is the internally studentized residual. Starting from the definition \\(D_i = (\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)})^\\top (\\mathbf{X}^\\top\\mathbf{X})(\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)}) / (p\\hat{\\sigma}^2)\\), use the Sherman-Morrison-Woodbury update to derive this formula.',
                    hint: 'The key identity is \\(\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{x}_i e_i / (1 - h_{ii})\\).',
                    solution: 'By the Sherman-Morrison formula applied to deleting observation \\(i\\), we have \\(\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{x}_i e_i / (1 - h_{ii})\\). Substituting into the definition: \\(D_i = \\frac{1}{p\\hat{\\sigma}^2} \\cdot \\frac{e_i^2}{(1-h_{ii})^2} \\cdot \\mathbf{x}_i^\\top (\\mathbf{X}^\\top\\mathbf{X})^{-1} (\\mathbf{X}^\\top\\mathbf{X}) (\\mathbf{X}^\\top\\mathbf{X})^{-1} \\mathbf{x}_i = \\frac{e_i^2}{p\\hat{\\sigma}^2(1-h_{ii})^2} \\cdot h_{ii}\\), since \\(h_{ii} = \\mathbf{x}_i^\\top(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{x}_i\\). Writing the internally studentized residual as \\(r_i = e_i / (\\hat{\\sigma}\\sqrt{1-h_{ii}})\\), we get \\(e_i^2 = r_i^2 \\hat{\\sigma}^2 (1-h_{ii})\\), so \\(D_i = \\frac{r_i^2 \\hat{\\sigma}^2(1-h_{ii})}{p\\hat{\\sigma}^2(1-h_{ii})^2} \\cdot h_{ii} = \\frac{r_i^2}{p} \\cdot \\frac{h_{ii}}{(1-h_{ii})^2}\\) as claimed.'
                },
                {
                    question: 'In a mixed effects model with 20 clusters of size 5, you delete cluster 3 and find that \\(\\hat{\\beta}_1\\) changes from 2.45 to 1.89. The estimated standard error of \\(\\hat{\\beta}_1\\) is 0.22. Compute the approximate cluster-level DFBETAS for \\(\\beta_1\\) with respect to cluster 3 and assess whether it indicates problematic influence.',
                    hint: 'Use the DFBETAS formula adapted for cluster deletion.',
                    solution: 'The cluster-level DFBETAS is \\(\\mathrm{DFBETAS}_{1,3} = (\\hat{\\beta}_1 - \\hat{\\beta}_{1,(3)}) / \\mathrm{SE}(\\hat{\\beta}_1) = (2.45 - 1.89) / 0.22 = 0.56 / 0.22 \\approx 2.55\\). The standard cutoff is \\(2/\\sqrt{J}\\) where \\(J\\) is the number of clusters, giving \\(2/\\sqrt{20} \\approx 0.447\\). Since \\(2.55 \\gg 0.447\\), cluster 3 is highly influential for \\(\\beta_1\\). Removing one cluster out of 20 shifts the coefficient by 2.55 standard errors, which is substantial. This warrants investigation: inspect the data in cluster 3 for data quality issues, unusual covariate values, or a genuinely different subpopulation. Report the analysis both with and without cluster 3.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: The Bootstrap: Nonparametric and Parametric
        // ============================================================
        {
            id: 'ch19-sec03',
            title: 'The Bootstrap: Nonparametric and Parametric',
            content: `
<h2>6 &mdash; The Bootstrap Principle</h2>

<h3>6.1 Motivation</h3>

<p>Classical inference relies on asymptotic normality or known sampling distributions. When the sample size is small, the model is complex, or the statistic of interest has no tractable closed-form distribution, these approaches can fail. The <em>bootstrap</em> (Efron, 1979) provides a general-purpose method for approximating sampling distributions by resampling from the data itself.</p>

<div class="env-block intuition">
<div class="env-title">Intuition</div>
<div class="env-body"><p>The bootstrap principle: the empirical distribution \\(\\hat{F}_n\\) is our best estimate of the true data-generating distribution \\(F\\). If we could draw new samples from \\(F\\), we could characterize the sampling distribution of any statistic \\(T_n = t(\\mathbf{Y})\\). Since we cannot sample from \\(F\\), we instead sample from \\(\\hat{F}_n\\), which amounts to drawing with replacement from the observed data. The bootstrap distribution of \\(T_n^*\\) approximates the true sampling distribution of \\(T_n\\).</p></div>
</div>

<h3>6.2 The Nonparametric Bootstrap</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.7 (Nonparametric Bootstrap)</div>
<div class="env-body"><p>Given observed data \\((y_1, \\ldots, y_n)\\) and a statistic \\(T_n = t(y_1, \\ldots, y_n)\\):
<ol>
<li>For \\(b = 1, \\ldots, B\\): draw a bootstrap sample \\(\\mathbf{y}^{*b} = (y_1^{*b}, \\ldots, y_n^{*b})\\) by sampling with replacement from \\(\\{y_1, \\ldots, y_n\\}\\).</li>
<li>Compute the bootstrap replicate \\(T_n^{*b} = t(\\mathbf{y}^{*b})\\).</li>
<li>The empirical distribution of \\(\\{T_n^{*1}, \\ldots, T_n^{*B}\\}\\) approximates the sampling distribution of \\(T_n\\).</li>
</ol></p></div>
</div>

<p>For regression models, there are two main nonparametric bootstrap strategies:</p>
<ul>
<li><strong>Case resampling (pairs bootstrap):</strong> Resample entire rows \\((\\mathbf{x}_i, y_i)\\). This is robust to heteroscedasticity and misspecification of the error distribution, but treats the design as random.</li>
<li><strong>Residual resampling:</strong> Keep the design matrix fixed, resample from the centered residuals \\(\\hat{e}_i - \\bar{e}\\), and construct \\(y_i^* = \\hat{\\mu}_i + e_i^*\\). This preserves the fixed-design structure but assumes homoscedastic, exchangeable errors.</li>
</ul>

<h3>6.3 The Parametric Bootstrap</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.8 (Parametric Bootstrap)</div>
<div class="env-body"><p>Fit a parametric model to obtain estimated parameters \\(\\hat{\\boldsymbol{\\theta}}\\). For \\(b = 1, \\ldots, B\\):
<ol>
<li>Simulate a new dataset \\(\\mathbf{y}^{*b}\\) from the fitted model \\(F(\\cdot \\mid \\hat{\\boldsymbol{\\theta}})\\).</li>
<li>Refit the model to \\(\\mathbf{y}^{*b}\\) to obtain \\(\\hat{\\boldsymbol{\\theta}}^{*b}\\).</li>
<li>The distribution of \\(\\hat{\\boldsymbol{\\theta}}^{*b}\\) approximates the sampling distribution of \\(\\hat{\\boldsymbol{\\theta}}\\).</li>
</ol></p></div>
</div>

<div class="env-block remark">
<div class="env-title">Remark 19.3</div>
<div class="env-body"><p>The parametric bootstrap is especially useful for mixed effects models, where the nonparametric bootstrap is problematic (should we resample observations or clusters?) and the asymptotic theory may be unreliable for variance components. By simulating from the fitted model, we naturally respect the hierarchical structure.</p></div>
</div>

<h2>7 &mdash; Bootstrap Confidence Intervals</h2>

<h3>7.1 Percentile Method</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.9 (Percentile Interval)</div>
<div class="env-body"><p>The \\(100(1-\\alpha)\\%\\) percentile bootstrap confidence interval is
\\[
\\bigl[T_{(\\alpha/2)}^*, \\; T_{(1-\\alpha/2)}^*\\bigr],
\\]
where \\(T_{(q)}^*\\) denotes the \\(q\\)-th quantile of the bootstrap distribution. This method is simple and transformation-respecting, but can have poor coverage when the bootstrap distribution is biased or skewed.</p></div>
</div>

<h3>7.2 The BCa Method</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.10 (BCa Interval)</div>
<div class="env-body"><p>The bias-corrected and accelerated (BCa) interval adjusts the percentile method for bias and skewness. Let \\(\\hat{z}_0 = \\Phi^{-1}\\bigl(\\#\\{T_n^{*b} < T_n\\}/B\\bigr)\\) be the bias correction and \\(\\hat{a}\\) the acceleration constant (estimated via jackknife). The BCa interval uses adjusted quantiles:
\\[
\\alpha_1 = \\Phi\\!\\left(\\hat{z}_0 + \\frac{\\hat{z}_0 + z_{\\alpha/2}}{1 - \\hat{a}(\\hat{z}_0 + z_{\\alpha/2})}\\right), \\quad
\\alpha_2 = \\Phi\\!\\left(\\hat{z}_0 + \\frac{\\hat{z}_0 + z_{1-\\alpha/2}}{1 - \\hat{a}(\\hat{z}_0 + z_{1-\\alpha/2})}\\right),
\\]
and the interval is \\([T_{(\\alpha_1)}^*, T_{(\\alpha_2)}^*]\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 19.3 (Bootstrap Consistency)</div>
<div class="env-body"><p>Under regularity conditions (\\(T_n\\) is a smooth functional of the empirical distribution), the nonparametric bootstrap is consistent: the bootstrap distribution of \\(\\sqrt{n}(T_n^* - T_n)\\) converges in distribution to the same limit as \\(\\sqrt{n}(T_n - \\theta)\\). Specifically, if \\(\\sqrt{n}(T_n - \\theta) \\xrightarrow{d} N(0, \\sigma^2)\\), then
\\[
\\sup_t \\bigl|P^*(\\sqrt{n}(T_n^* - T_n) \\leq t) - P(\\sqrt{n}(T_n - \\theta) \\leq t)\\bigr| \\xrightarrow{P} 0.
\\]</p></div>
</div>

<div class="env-block warning">
<div class="env-title">Warning</div>
<div class="env-body"><p>The bootstrap can fail when: (1) the statistic is not a smooth functional (e.g., the maximum of a uniform sample); (2) the data are not i.i.d. and the resampling scheme does not capture the dependence structure; (3) the parameter is on the boundary of the parameter space (e.g., variance components testing \\(H_0: \\sigma^2 = 0\\)).</p></div>
</div>
`,
            visualizations: [
                {
                    id: 'ch19-bootstrap-dist',
                    title: 'Bootstrap Distribution with Confidence Intervals',
                    description: 'Draw bootstrap samples and visualize the bootstrap distribution of the sample mean, with percentile and BCa confidence intervals. Click "Resample" to generate new data and bootstrap distribution.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = 560, H = 400;
                        var nObs = { value: 30 };
                        var B = 2000;

                        function invNorm(p) {
                            var a1 = -3.969683028665376e+01, a2 = 2.209460984245205e+02;
                            var a3 = -2.759285104469687e+02, a4 = 1.383577518672690e+02;
                            var a5 = -3.066479806614716e+01, a6 = 2.506628277459239e+00;
                            var b1 = -5.447609879822406e+01, b2 = 1.615858368580409e+02;
                            var b3 = -1.556989798598866e+02, b4 = 6.680131188771972e+01;
                            var b5 = -1.328068155288572e+01;
                            var c1 = -7.784894002430293e-03, c2 = -3.223964580411365e-01;
                            var c3 = -2.400758277161838e+00, c4 = -2.549732539343734e+00;
                            var c5 = 4.374664141464968e+00, c6 = 2.938163982698783e+00;
                            var d1 = 7.784695709041462e-03, d2 = 3.224671290700398e-01;
                            var d3 = 2.445134137142996e+00, d4 = 3.754408661907416e+00;
                            var pLow = 0.02425;
                            if (p < pLow) {
                                var q = Math.sqrt(-2 * Math.log(p));
                                return (((((c1*q+c2)*q+c3)*q+c4)*q+c5)*q+c6) / ((((d1*q+d2)*q+d3)*q+d4)*q+1);
                            } else if (p <= 1 - pLow) {
                                var q2 = p - 0.5, r = q2 * q2;
                                return (((((a1*r+a2)*r+a3)*r+a4)*r+a5)*r+a6)*q2 / (((((b1*r+b2)*r+b3)*r+b4)*r+b5)*r+1);
                            } else {
                                var q3 = Math.sqrt(-2 * Math.log(1 - p));
                                return -(((((c1*q3+c2)*q3+c3)*q3+c4)*q3+c5)*q3+c6) / ((((d1*q3+d2)*q3+d3)*q3+d4)*q3+1);
                            }
                        }

                        function phi(x) {
                            return 0.5 * (1 + VizEngine.erf(x / Math.SQRT2));
                        }

                        var origData = [];
                        var bootMeans = [];
                        var origMean = 0;

                        function generateAll() {
                            var n = nObs.value;
                            origData = [];
                            for (var i = 0; i < n; i++) {
                                origData.push(Math.exp(VizEngine.randomNormal(1, 0.5)));
                            }
                            origMean = VizEngine.mean(origData);
                            bootMeans = [];
                            for (var b = 0; b < B; b++) {
                                var s = 0;
                                for (var j = 0; j < n; j++) {
                                    s += origData[Math.floor(Math.random() * n)];
                                }
                                bootMeans.push(s / n);
                            }
                            bootMeans.sort(function(a, b) { return a - b; });
                        }

                        generateAll();

                        function draw() {
                            viz.clear();
                            var margin = { left: 60, right: 20, top: 40, bottom: 55 };
                            var plotW = W - margin.left - margin.right;
                            var plotH = H - margin.top - margin.bottom;

                            var bMin = bootMeans[0];
                            var bMax = bootMeans[bootMeans.length - 1];
                            var pad = (bMax - bMin) * 0.1;
                            bMin -= pad; bMax += pad;

                            var nBins = 40;
                            var binW = (bMax - bMin) / nBins;
                            var counts = new Array(nBins).fill(0);
                            for (var i = 0; i < bootMeans.length; i++) {
                                var idx = Math.min(Math.floor((bootMeans[i] - bMin) / binW), nBins - 1);
                                if (idx >= 0) counts[idx]++;
                            }
                            var maxCount = Math.max.apply(null, counts);

                            function toSx(v) { return margin.left + (v - bMin) / (bMax - bMin) * plotW; }
                            function toSy(v) { return margin.top + plotH - (v / maxCount) * plotH; }

                            for (var i = 0; i < nBins; i++) {
                                var x1 = toSx(bMin + i * binW);
                                var x2 = toSx(bMin + (i + 1) * binW);
                                var y1 = toSy(counts[i]);
                                var y2 = toSy(0);
                                ctx.fillStyle = '#58a6ff44';
                                ctx.fillRect(x1, y1, x2 - x1 - 1, y2 - y1);
                                ctx.strokeStyle = '#58a6ff88';
                                ctx.lineWidth = 0.5;
                                ctx.strokeRect(x1, y1, x2 - x1 - 1, y2 - y1);
                            }

                            var pLo = Math.floor(0.025 * B);
                            var pHi = Math.floor(0.975 * B);
                            var ciLo = bootMeans[pLo];
                            var ciHi = bootMeans[pHi];

                            var below = 0;
                            for (var i = 0; i < B; i++) {
                                if (bootMeans[i] < origMean) below++;
                            }
                            var z0 = invNorm(Math.max(0.001, Math.min(0.999, below / B)));

                            var n = origData.length;
                            var jackMeans = [];
                            for (var i = 0; i < n; i++) {
                                var s = 0;
                                for (var j = 0; j < n; j++) {
                                    if (j !== i) s += origData[j];
                                }
                                jackMeans.push(s / (n - 1));
                            }
                            var jackBar = VizEngine.mean(jackMeans);
                            var num = 0, den = 0;
                            for (var i = 0; i < n; i++) {
                                var d = jackBar - jackMeans[i];
                                num += d * d * d;
                                den += d * d;
                            }
                            var aHat = den > 0 ? num / (6 * Math.pow(den, 1.5)) : 0;

                            var zLo = invNorm(0.025);
                            var zHi = invNorm(0.975);
                            var denom1 = 1 - aHat * (z0 + zLo);
                            var denom2 = 1 - aHat * (z0 + zHi);
                            var a1 = Math.abs(denom1) > 1e-10 ? phi(z0 + (z0 + zLo) / denom1) : 0.025;
                            var a2 = Math.abs(denom2) > 1e-10 ? phi(z0 + (z0 + zHi) / denom2) : 0.975;
                            a1 = Math.max(0, Math.min(1, a1));
                            a2 = Math.max(0, Math.min(1, a2));
                            var bcaLo = bootMeans[Math.max(0, Math.min(B - 1, Math.floor(a1 * B)))];
                            var bcaHi = bootMeans[Math.max(0, Math.min(B - 1, Math.floor(a2 * B)))];

                            function drawCI(lo, hi, y, color, label) {
                                var sx1 = toSx(lo), sx2 = toSx(hi);
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 3;
                                ctx.beginPath(); ctx.moveTo(sx1, y); ctx.lineTo(sx2, y); ctx.stroke();
                                ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(sx1, y - 6); ctx.lineTo(sx1, y + 6); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(sx2, y - 6); ctx.lineTo(sx2, y + 6); ctx.stroke();
                                ctx.fillStyle = color;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText(label + ': [' + lo.toFixed(3) + ', ' + hi.toFixed(3) + ']', Math.min(sx2 + 5, W - 180), y + 3);
                            }

                            drawCI(ciLo, ciHi, margin.top + plotH + 18, '#3fb950', 'Percentile');
                            drawCI(bcaLo, bcaHi, margin.top + plotH + 36, '#f0883e', 'BCa');

                            var origSx = toSx(origMean);
                            ctx.setLineDash([5, 3]);
                            ctx.strokeStyle = '#f85149';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(origSx, margin.top); ctx.lineTo(origSx, margin.top + plotH); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = '#f85149';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('observed mean = ' + origMean.toFixed(3), origSx, margin.top - 5);

                            ctx.fillStyle = '#e0e0e0';
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Bootstrap Distribution of Sample Mean (B=' + B + ', n=' + nObs.value + ')', W / 2, 16);

                            ctx.fillStyle = '#8b949e';
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var nTicks = 6;
                            for (var i = 0; i <= nTicks; i++) {
                                var v = bMin + (bMax - bMin) * i / nTicks;
                                ctx.fillText(v.toFixed(2), toSx(v), margin.top + plotH + 10);
                            }
                            ctx.textAlign = 'right';
                            for (var i = 0; i <= 4; i++) {
                                var c = Math.round(maxCount * i / 4);
                                ctx.fillText(String(c), margin.left - 5, toSy(c));
                            }

                            ctx.fillStyle = '#8b949e';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('SE(boot) = ' + VizEngine.std(bootMeans).toFixed(4), W - 15, margin.top + 15);
                            ctx.fillText('z0 = ' + z0.toFixed(3) + ', a = ' + aHat.toFixed(4), W - 15, margin.top + 30);
                        }

                        VizEngine.createSlider(controls, 'n', 10, 100, nObs.value, 5, function(v) {
                            nObs.value = Math.round(v);
                            generateAll();
                            draw();
                        });
                        VizEngine.createButton(controls, 'Resample', function() {
                            generateAll();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain the difference between the case (pairs) bootstrap and the residual bootstrap for a linear regression model. In what situations would you prefer one over the other?',
                    hint: 'Think about what assumptions each method makes about the design matrix and error structure.',
                    solution: 'The case bootstrap resamples entire rows \\((\\mathbf{x}_i, y_i)\\), treating both predictors and responses as random. It is valid under heteroscedasticity and treats the design as part of the data-generating process, making it appropriate when covariates are random (observational studies). However, it can produce bootstrap samples with collinear or degenerate design matrices. The residual bootstrap fixes the design matrix, computes residuals \\(\\hat{e}_i = y_i - \\hat{y}_i\\), resamples these residuals, and constructs \\(y_i^* = \\hat{y}_i + e_i^*\\). This preserves the exact design but assumes errors are exchangeable (homoscedastic and identically distributed). Prefer the case bootstrap when errors may be heteroscedastic or when the design is random; prefer the residual bootstrap when the design is fixed by experimental control and homoscedasticity is reasonable.'
                },
                {
                    question: 'You have \\(B = 5000\\) bootstrap replicates of a regression coefficient: \\(\\hat{\\beta}^{*1}, \\ldots, \\hat{\\beta}^{*5000}\\). The original estimate is \\(\\hat{\\beta} = 1.34\\). You find that 4830 of the bootstrap replicates are less than \\(\\hat{\\beta}\\). Compute the bias-correction constant \\(\\hat{z}_0\\) and explain what it means.',
                    hint: 'Use the normal quantile function: \\(\\hat{z}_0 = \\Phi^{-1}(4830/5000)\\).',
                    solution: 'The bias-correction constant is \\(\\hat{z}_0 = \\Phi^{-1}(4830/5000) = \\Phi^{-1}(0.966) \\approx 1.825\\). This means the bootstrap distribution is centered substantially below the observed estimate: 96.6% of bootstrap replicates fall below \\(\\hat{\\beta} = 1.34\\). A positive \\(\\hat{z}_0\\) indicates downward bias in the bootstrap distribution relative to the observed statistic. If the bootstrap were perfectly centered on \\(\\hat{\\beta}\\), we would have \\(\\hat{z}_0 = 0\\). The BCa interval uses \\(\\hat{z}_0\\) to shift the percentile endpoints, producing an interval that corrects for this bias. With \\(\\hat{z}_0 \\approx 1.83\\), the BCa interval will be shifted noticeably to the right compared to the naive percentile interval.'
                },
                {
                    question: 'Describe how you would implement a parametric bootstrap to test whether the random-intercept variance \\(\\sigma_b^2\\) in a linear mixed model is zero. Why is this preferable to the standard likelihood ratio test in this setting?',
                    hint: 'The null hypothesis places the parameter on the boundary of the parameter space.',
                    solution: 'Procedure: (1) Fit the full model (random intercepts) to get \\(\\hat{\\sigma}_b^2, \\hat{\\sigma}^2, \\hat{\\boldsymbol{\\beta}}\\), and fit the reduced model (no random intercepts) to get \\(\\hat{\\sigma}_0^2, \\hat{\\boldsymbol{\\beta}}_0\\). Compute the observed LR statistic \\(\\Lambda_{\\mathrm{obs}} = -2(\\ell_0 - \\ell_1)\\). (2) For \\(b = 1, \\ldots, B\\): simulate data from the fitted null model (ordinary linear regression with \\(\\hat{\\sigma}_0^2, \\hat{\\boldsymbol{\\beta}}_0\\)), fit both models, and compute \\(\\Lambda^{*b}\\). (3) The p-value is \\(\\#\\{\\Lambda^{*b} \\geq \\Lambda_{\\mathrm{obs}}\\}/B\\). This is preferable because testing \\(H_0: \\sigma_b^2 = 0\\) places the parameter on the boundary of \\([0, \\infty)\\). The classical LR test assumes a \\(\\chi^2_1\\) null distribution, but the true null distribution is a 50:50 mixture of a point mass at 0 and \\(\\chi^2_1\\) (Self and Liang, 1987). The parametric bootstrap automatically captures the correct null distribution without needing to derive the mixture analytically.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Permutation Tests
        // ============================================================
        {
            id: 'ch19-sec04',
            title: 'Permutation Tests',
            content: `
<h2>8 &mdash; Permutation Tests</h2>

<h3>8.1 The Permutation Principle</h3>

<p>Permutation tests (also called randomization tests) provide exact tests of sharp null hypotheses by exploiting the exchangeability of observations under the null. Unlike the bootstrap, which approximates a sampling distribution, permutation tests produce exact p-values (up to Monte Carlo error) under the null hypothesis.</p>

<div class="env-block definition">
<div class="env-title">Definition 19.11 (Permutation Test)</div>
<div class="env-body"><p>Consider testing \\(H_0\\): the distribution of \\(Y\\) does not depend on group label \\(Z\\). Given observed test statistic \\(T_{\\mathrm{obs}}\\):
<ol>
<li>For \\(b = 1, \\ldots, B\\): randomly permute the group labels \\(Z\\) among the observations, keeping \\(Y\\) fixed, and compute \\(T^{*b}\\).</li>
<li>The permutation p-value is
\\[
p = \\frac{1 + \\#\\{T^{*b} \\geq T_{\\mathrm{obs}}\\}}{B + 1}.
\\]
</li>
</ol>
The "+1" in numerator and denominator includes the observed data as one of the permutations, ensuring a valid p-value.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 19.4 (Exactness of Permutation Tests)</div>
<div class="env-body"><p>If the observations are exchangeable under \\(H_0\\) (i.e., the joint distribution is invariant to permutations of the group labels), then the permutation p-value satisfies
\\[
P(p \\leq \\alpha \\mid H_0) \\leq \\alpha
\\]
for any \\(\\alpha \\in (0,1)\\), regardless of the sample size, the distribution of \\(Y\\), or the choice of test statistic \\(T\\). If we enumerate all \\(\\binom{n}{n_1}\\) permutations (exact permutation test), the p-value is exact rather than just valid.</p></div>
</div>

<h3>8.2 Choice of Test Statistic</h3>

<p>The permutation test is valid for any test statistic, but power depends on the choice. Common options:</p>
<ul>
<li><strong>Difference in means:</strong> \\(T = \\bar{Y}_1 - \\bar{Y}_0\\). Powerful against location shifts.</li>
<li><strong>t-statistic:</strong> \\(T = (\\bar{Y}_1 - \\bar{Y}_0)/\\hat{\\mathrm{SE}}\\). Similar power to difference in means for equal variances; better under unequal variances.</li>
<li><strong>Kolmogorov-Smirnov:</strong> \\(T = \\sup_y |\\hat{F}_1(y) - \\hat{F}_0(y)|\\). Sensitive to any distributional difference (location, scale, shape).</li>
<li><strong>F-statistic:</strong> For comparing \\(k > 2\\) groups (permutation ANOVA).</li>
</ul>

<h3>8.3 Permutation Tests in Regression</h3>

<p>To test \\(H_0: \\beta_j = 0\\) in a regression model, the Freedman-Lane procedure is recommended:</p>
<ol>
<li>Fit the reduced model (without predictor \\(j\\)) and compute residuals \\(\\hat{\\mathbf{e}}\\).</li>
<li>Permute \\(\\hat{\\mathbf{e}}\\) and add back the reduced fitted values: \\(\\mathbf{y}^* = \\hat{\\boldsymbol{\\mu}}_{\\text{red}} + \\Pi\\hat{\\mathbf{e}}\\), where \\(\\Pi\\) is a permutation matrix.</li>
<li>Fit the full model to \\(\\mathbf{y}^*\\) and record the test statistic for \\(\\beta_j\\).</li>
</ol>

<div class="env-block remark">
<div class="env-title">Remark 19.4</div>
<div class="env-body"><p>Naive permutation of \\(\\mathbf{y}\\) in a multiple regression does not produce a valid test for individual coefficients because it breaks the correlation structure with other predictors. The Freedman-Lane procedure permutes residuals from the reduced model, preserving the relationships among the nuisance variables.</p></div>
</div>

<h3>8.4 Bootstrap vs. Permutation</h3>

<table>
<tr><th>Property</th><th>Bootstrap</th><th>Permutation Test</th></tr>
<tr><td>Purpose</td><td>Estimate sampling distribution</td><td>Test a null hypothesis</td></tr>
<tr><td>Resampling</td><td>With replacement</td><td>Without replacement (permute labels)</td></tr>
<tr><td>Validity</td><td>Asymptotic</td><td>Exact under exchangeability</td></tr>
<tr><td>Confidence intervals</td><td>Yes</td><td>By inversion (computationally expensive)</td></tr>
<tr><td>Assumptions</td><td>i.i.d. or appropriate block structure</td><td>Exchangeability under \\(H_0\\)</td></tr>
</table>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'A clinical trial has 12 patients in the treatment group and 10 in the control group. You observe a difference in mean outcomes of \\(\\bar{Y}_T - \\bar{Y}_C = 3.2\\). After 9999 random permutations, 312 produce a difference at least as large as 3.2. Compute the two-sided permutation p-value and interpret.',
                    hint: 'Remember to include the observed data as one permutation, and consider both tails for a two-sided test.',
                    solution: 'The one-sided permutation p-value (testing if treatment mean exceeds control) is \\(p_{\\text{one}} = (312 + 1)/(9999 + 1) = 313/10000 = 0.0313\\). For a two-sided test, we also need to count permutations where the difference is \\(\\leq -3.2\\). Assuming symmetry of the permutation distribution (which holds when sample sizes are equal or approximately so), the two-sided p-value is approximately \\(2 \\times 0.0313 = 0.0626\\). More precisely, we should count permutations with \\(|T^*| \\geq 3.2\\) directly: if 312 have \\(T^* \\geq 3.2\\) and (by approximate symmetry) about 312 have \\(T^* \\leq -3.2\\), then \\(p_{\\text{two}} \\approx (624 + 1)/10000 = 0.0625\\). At significance level 0.05, we do not reject \\(H_0\\) (two-sided), but at 0.10 we would. This is an exact test, valid regardless of distributional assumptions.'
                },
                {
                    question: 'Explain why permuting the response vector \\(\\mathbf{y}\\) directly is not a valid way to test \\(H_0: \\beta_1 = 0\\) in the model \\(Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\varepsilon\\) when \\(X_1\\) and \\(X_2\\) are correlated. What does the Freedman-Lane procedure do to fix this problem?',
                    hint: 'Consider what happens to the relationship between \\(X_2\\) and \\(Y\\) when you permute \\(Y\\).',
                    solution: 'When \\(X_1\\) and \\(X_2\\) are correlated, permuting \\(\\mathbf{y}\\) destroys the relationship between \\(Y\\) and both \\(X_1\\) and \\(X_2\\). Under \\(H_0: \\beta_1 = 0\\), the true model is \\(Y = \\beta_0 + \\beta_2 X_2 + \\varepsilon\\), so \\(Y\\) and \\(X_2\\) are not independent. By permuting \\(\\mathbf{y}\\), we generate data under the implicit null "\\(Y\\) is independent of all predictors," which is a stronger null than \\(\\beta_1 = 0\\). This makes the test conservative (under-rejects) when \\(\\beta_2 \\neq 0\\). The Freedman-Lane procedure fixes this by: (1) fitting the reduced model \\(Y = \\beta_0 + \\beta_2 X_2 + \\varepsilon\\) to get residuals \\(\\hat{e}_i\\) that have the effect of \\(X_2\\) removed; (2) permuting these residuals; (3) adding permuted residuals back to the reduced fitted values \\(\\hat{\\mu}_{\\text{red},i}\\). This preserves the \\(Y\\)-\\(X_2\\) relationship while breaking only the \\(Y\\)-\\(X_1\\) relationship (conditional on \\(X_2\\)), which correctly reflects \\(H_0: \\beta_1 = 0\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Cross-Validation: LOO, k-fold, Repeated
        // ============================================================
        {
            id: 'ch19-sec05',
            title: 'Cross-Validation: LOO, k-fold, Repeated',
            content: `
<h2>9 &mdash; Cross-Validation for Model Assessment</h2>

<h3>9.1 The Goal: Estimating Prediction Error</h3>

<p>The fundamental goal of model validation is to estimate the <em>expected prediction error</em> (EPE), the expected loss on a new, independent observation drawn from the same population:</p>
\\[
\\mathrm{EPE} = E_{Y_{\\text{new}}, \\mathbf{x}_{\\text{new}}}\\bigl[L(Y_{\\text{new}}, \\hat{f}(\\mathbf{x}_{\\text{new}}))\\bigr],
\\]
<p>where \\(L\\) is a loss function (squared error, deviance, misclassification, etc.) and \\(\\hat{f}\\) is the fitted model. Training error underestimates EPE because the same data are used for fitting and evaluation. Cross-validation estimates EPE by systematically holding out portions of the data.</p>

<h3>9.2 Leave-One-Out Cross-Validation (LOOCV)</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.12 (LOOCV)</div>
<div class="env-body"><p>For each observation \\(i = 1, \\ldots, n\\):
<ol>
<li>Fit the model to all observations except \\(i\\).</li>
<li>Predict \\(\\hat{y}_{i(i)} = \\hat{f}_{(i)}(\\mathbf{x}_i)\\).</li>
<li>Compute the prediction error \\(L(y_i, \\hat{y}_{i(i)})\\).</li>
</ol>
The LOOCV estimate is
\\[
\\mathrm{CV}_{\\mathrm{LOO}} = \\frac{1}{n} \\sum_{i=1}^n L(y_i, \\hat{y}_{i(i)}).
\\]</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 19.5 (LOOCV Shortcut for Linear Models)</div>
<div class="env-body"><p>For ordinary least squares with squared error loss, LOOCV can be computed from a single model fit:
\\[
\\mathrm{CV}_{\\mathrm{LOO}} = \\frac{1}{n} \\sum_{i=1}^n \\left(\\frac{e_i}{1 - h_{ii}}\\right)^2,
\\]
where \\(e_i\\) is the ordinary residual and \\(h_{ii}\\) is the leverage. No refitting is required.</p></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof Sketch</div>
<div class="env-body"><p>By the Sherman-Morrison formula, deleting observation \\(i\\) and predicting at \\(\\mathbf{x}_i\\) gives \\(\\hat{y}_{i(i)} = \\hat{y}_i - h_{ii} e_i / (1 - h_{ii})\\), so \\(y_i - \\hat{y}_{i(i)} = e_i + h_{ii} e_i / (1 - h_{ii}) = e_i / (1 - h_{ii})\\). Squaring and averaging yields the result.</p>
<div class="qed">&#8718;</div></div>
</div>

<h3>9.3 k-fold Cross-Validation</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.13 (k-fold CV)</div>
<div class="env-body"><p>Partition the data randomly into \\(k\\) roughly equal-sized folds \\(F_1, \\ldots, F_k\\). For each fold \\(j\\):
<ol>
<li>Fit the model to all data except fold \\(j\\).</li>
<li>Predict on fold \\(j\\) and compute the fold error \\(\\mathrm{Err}_j = \\frac{1}{|F_j|} \\sum_{i \\in F_j} L(y_i, \\hat{y}_{i(j)})\\).</li>
</ol>
The \\(k\\)-fold CV estimate is
\\[
\\mathrm{CV}_k = \\frac{1}{k} \\sum_{j=1}^k \\mathrm{Err}_j.
\\]</p></div>
</div>

<p>LOOCV is the special case \\(k = n\\). Common choices are \\(k = 5\\) and \\(k = 10\\).</p>

<h3>9.4 Bias-Variance Tradeoff in Cross-Validation</h3>

<div class="env-block intuition">
<div class="env-title">Intuition: The Bias-Variance Tradeoff of k</div>
<div class="env-body"><p>The choice of \\(k\\) involves a bias-variance tradeoff:
<ul>
<li><strong>Large \\(k\\) (toward LOOCV):</strong> Each training set has \\(n - n/k \\approx n\\) observations, so the models are nearly identical to the full-data model. This gives low bias (the CV estimate is nearly unbiased for the true EPE). However, the \\(k\\) fold estimates are highly correlated (overlapping training sets), leading to high variance of the overall CV estimate.</li>
<li><strong>Small \\(k\\):</strong> Each training set has only \\((k-1)/k\\) of the data, introducing upward bias in the estimated EPE (the model is trained on less data). But the fold estimates are less correlated, reducing variance.</li>
</ul>
The sweet spot of \\(k = 5\\) or \\(k = 10\\) balances these effects empirically.</p></div>
</div>

<h3>9.5 Repeated Cross-Validation</h3>

<p>A single \\(k\\)-fold partition is random, and results can vary substantially. Repeated cross-validation averages over \\(R\\) independent random partitions:</p>
\\[
\\mathrm{CV}_{k,R} = \\frac{1}{R} \\sum_{r=1}^R \\mathrm{CV}_k^{(r)}.
\\]
<p>This reduces variance at the cost of \\(R\\) times more computation. With \\(R = 10\\) repetitions of 10-fold CV, we fit the model \\(10 \\times 10 = 100\\) times.</p>

<h3>9.6 Cross-Validation for Model Selection</h3>

<div class="env-block warning">
<div class="env-title">Warning (Information Leakage)</div>
<div class="env-body"><p>When using cross-validation for model selection, all data-dependent choices (variable selection, tuning parameter selection, feature engineering) must be performed within each fold. If you select variables on the full dataset and then cross-validate, the CV error is biased downward. The correct procedure is: for each fold, select variables on the training portion only, then evaluate on the held-out fold.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Proposition 19.6 (One-Standard-Error Rule)</div>
<div class="env-body"><p>When comparing models of different complexity via cross-validation, the one-standard-error rule selects the simplest model whose CV error is within one standard error of the minimum CV error. This provides a principled guard against overfitting: if two models have statistically indistinguishable prediction error, prefer the simpler one.</p></div>
</div>
`,
            visualizations: [
                {
                    id: 'ch19-cv-bias-variance',
                    title: 'k-Fold CV: Bias-Variance Tradeoff',
                    description: 'Adjust k to see how the number of folds affects the bias and variance of the cross-validation error estimate. Choose polynomial degree to see CV error for different model complexities.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = 560, H = 400;
                        var kVal = { value: 5 };
                        var degreeVal = { value: 3 };

                        var n = 50;
                        var data = [];

                        function trueFn(x) {
                            return 2 + 0.8 * x - 0.15 * x * x + 0.01 * x * x * x;
                        }

                        function generateData() {
                            data = [];
                            for (var i = 0; i < n; i++) {
                                var xi = -2 + 9 * i / (n - 1) + VizEngine.randomNormal(0, 0.15);
                                var yi = trueFn(xi) + VizEngine.randomNormal(0, 1.5);
                                data.push({ x: xi, y: yi });
                            }
                        }

                        generateData();

                        function polyFit(xArr, yArr, deg) {
                            var nn = xArr.length;
                            var cols = deg + 1;
                            var X = [];
                            for (var i = 0; i < nn; i++) {
                                var row = [];
                                for (var j = 0; j <= deg; j++) row.push(Math.pow(xArr[i], j));
                                X.push(row);
                            }
                            var XtX = [], XtY = [];
                            for (var i = 0; i < cols; i++) {
                                XtX[i] = [];
                                for (var j = 0; j < cols; j++) {
                                    var s = 0;
                                    for (var k = 0; k < nn; k++) s += X[k][i] * X[k][j];
                                    XtX[i][j] = s;
                                }
                                var sy = 0;
                                for (var k = 0; k < nn; k++) sy += X[k][i] * yArr[k];
                                XtY[i] = sy;
                            }
                            var A = [];
                            for (var i = 0; i < cols; i++) {
                                A[i] = XtX[i].slice();
                                A[i].push(XtY[i]);
                            }
                            for (var i = 0; i < cols; i++) {
                                var maxR = i;
                                for (var r = i + 1; r < cols; r++) {
                                    if (Math.abs(A[r][i]) > Math.abs(A[maxR][i])) maxR = r;
                                }
                                var tmp = A[i]; A[i] = A[maxR]; A[maxR] = tmp;
                                if (Math.abs(A[i][i]) < 1e-14) continue;
                                var piv = A[i][i];
                                for (var j = i; j <= cols; j++) A[i][j] /= piv;
                                for (var r = 0; r < cols; r++) {
                                    if (r === i) continue;
                                    var f = A[r][i];
                                    for (var j = i; j <= cols; j++) A[r][j] -= f * A[i][j];
                                }
                            }
                            var beta = [];
                            for (var i = 0; i < cols; i++) beta[i] = A[i][cols];
                            return beta;
                        }

                        function polyPredict(beta, x) {
                            var s = 0;
                            for (var j = 0; j < beta.length; j++) s += beta[j] * Math.pow(x, j);
                            return s;
                        }

                        function computeCV(k, deg) {
                            var indices = [];
                            for (var i = 0; i < n; i++) indices.push(i);
                            for (var i = n - 1; i > 0; i--) {
                                var j = Math.floor(Math.random() * (i + 1));
                                var tmp = indices[i]; indices[i] = indices[j]; indices[j] = tmp;
                            }
                            var folds = [];
                            for (var f = 0; f < k; f++) folds[f] = [];
                            for (var i = 0; i < n; i++) folds[i % k].push(indices[i]);

                            var foldErrs = [];
                            for (var f = 0; f < k; f++) {
                                var trainX = [], trainY = [], testX = [], testY = [];
                                var inFold = {};
                                for (var fi = 0; fi < folds[f].length; fi++) inFold[folds[f][fi]] = true;
                                for (var j = 0; j < n; j++) {
                                    if (inFold[j]) {
                                        testX.push(data[j].x);
                                        testY.push(data[j].y);
                                    } else {
                                        trainX.push(data[j].x);
                                        trainY.push(data[j].y);
                                    }
                                }
                                if (trainX.length <= deg) { foldErrs.push(100); continue; }
                                var beta = polyFit(trainX, trainY, deg);
                                var fErr = 0;
                                for (var ti = 0; ti < testX.length; ti++) {
                                    var pred = polyPredict(beta, testX[ti]);
                                    fErr += (testY[ti] - pred) * (testY[ti] - pred);
                                }
                                foldErrs.push(fErr / testX.length);
                            }
                            return foldErrs;
                        }

                        function draw() {
                            viz.clear();
                            var margin = { left: 55, right: 20, top: 35, bottom: 45 };
                            var plotW = W - margin.left - margin.right;
                            var plotH = (H - margin.top - margin.bottom - 25) / 2;
                            var deg = degreeVal.value;

                            var allX = data.map(function(d) { return d.x; });
                            var allY = data.map(function(d) { return d.y; });
                            var xMin = Math.min.apply(null, allX) - 0.5;
                            var xMax = Math.max.apply(null, allX) + 0.5;
                            var yMin = Math.min.apply(null, allY) - 1;
                            var yMax = Math.max.apply(null, allY) + 1;

                            function toSx(v) { return margin.left + (v - xMin) / (xMax - xMin) * plotW; }
                            function toSy(v) { return margin.top + plotH - (v - yMin) / (yMax - yMin) * plotH; }

                            ctx.fillStyle = '#e0e0e0';
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Data & Polynomial Fit (degree ' + deg + ')', W / 2, 14);

                            for (var i = 0; i < n; i++) {
                                var sx = toSx(data[i].x);
                                var sy = toSy(data[i].y);
                                ctx.fillStyle = '#58a6ff66';
                                ctx.beginPath();
                                ctx.arc(sx, sy, 3, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            var beta = polyFit(allX, allY, deg);
                            ctx.strokeStyle = '#f0883e';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px <= plotW; px++) {
                                var xv = xMin + (xMax - xMin) * px / plotW;
                                var yv = polyPredict(beta, xv);
                                var sy = toSy(yv);
                                if (sy < margin.top - 20 || sy > margin.top + plotH + 20) {
                                    started = false; continue;
                                }
                                if (!started) { ctx.moveTo(margin.left + px, sy); started = true; }
                                else ctx.lineTo(margin.left + px, sy);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = '#3fb95066';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            for (var px = 0; px <= plotW; px++) {
                                var xv = xMin + (xMax - xMin) * px / plotW;
                                var yv = trueFn(xv);
                                var sy = toSy(yv);
                                if (px === 0) ctx.moveTo(margin.left + px, sy);
                                else ctx.lineTo(margin.left + px, sy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = '#8b949e';
                            ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Orange: fitted poly | Green dashed: true function', margin.left, margin.top + plotH + 12);

                            var cvTop = margin.top + plotH + 25;
                            var cvPlotH = plotH;
                            var kNow = kVal.value;
                            var reps = 15;

                            var kRange = [2, 3, 5, 7, 10, 15, 20, 25, 30, 40, 50];
                            kRange = kRange.filter(function(k) { return k <= n; });
                            var cvResults = [];
                            for (var ki = 0; ki < kRange.length; ki++) {
                                var allFoldMeans = [];
                                for (var r = 0; r < reps; r++) {
                                    var foldErrs = computeCV(kRange[ki], deg);
                                    var m = VizEngine.mean(foldErrs);
                                    allFoldMeans.push(m);
                                }
                                cvResults.push({
                                    k: kRange[ki],
                                    mean: VizEngine.mean(allFoldMeans),
                                    se: allFoldMeans.length > 1 ? Math.sqrt(VizEngine.sampleVariance(allFoldMeans)) : 0
                                });
                            }

                            var cvVals = cvResults.map(function(r) { return r.mean; });
                            var cvSes = cvResults.map(function(r) { return r.se; });
                            var cvYMin = Math.max(0, Math.min.apply(null, cvVals.map(function(v, i) { return v - cvSes[i]; })) * 0.8);
                            var cvYMax = Math.max.apply(null, cvVals.map(function(v, i) { return v + cvSes[i]; })) * 1.2;
                            if (!isFinite(cvYMin) || cvYMin < 0) cvYMin = 0;
                            if (!isFinite(cvYMax) || cvYMax <= cvYMin) cvYMax = cvYMin + 5;

                            function toCvSx(k) {
                                var logK = Math.log(k);
                                var logMin = Math.log(kRange[0]);
                                var logMax = Math.log(kRange[kRange.length - 1]);
                                return margin.left + (logK - logMin) / (logMax - logMin) * plotW;
                            }
                            function toCvSy(v) { return cvTop + cvPlotH - (v - cvYMin) / (cvYMax - cvYMin) * cvPlotH; }

                            ctx.fillStyle = '#e0e0e0';
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('CV Error vs k (degree ' + deg + ', ' + reps + ' reps each)', W / 2, cvTop - 8);

                            ctx.fillStyle = '#3fb9a033';
                            ctx.beginPath();
                            for (var ki = 0; ki < cvResults.length; ki++) {
                                var sx = toCvSx(cvResults[ki].k);
                                var sy = toCvSy(cvResults[ki].mean + cvResults[ki].se);
                                if (ki === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            for (var ki = cvResults.length - 1; ki >= 0; ki--) {
                                var sx = toCvSx(cvResults[ki].k);
                                var sy = toCvSy(cvResults[ki].mean - cvResults[ki].se);
                                ctx.lineTo(sx, sy);
                            }
                            ctx.closePath();
                            ctx.fill();

                            ctx.strokeStyle = '#3fb9a0';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var ki = 0; ki < cvResults.length; ki++) {
                                var sx = toCvSx(cvResults[ki].k);
                                var sy = toCvSy(cvResults[ki].mean);
                                if (ki === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            for (var ki = 0; ki < cvResults.length; ki++) {
                                var sx = toCvSx(cvResults[ki].k);
                                var sy = toCvSy(cvResults[ki].mean);
                                ctx.fillStyle = '#3fb9a0';
                                ctx.beginPath();
                                ctx.arc(sx, sy, 3, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            var closestIdx = 0;
                            var closestDist = 9999;
                            for (var ki = 0; ki < kRange.length; ki++) {
                                var d = Math.abs(kRange[ki] - kNow);
                                if (d < closestDist) { closestDist = d; closestIdx = ki; }
                            }
                            var selK = kRange[closestIdx];
                            var selSx = toCvSx(selK);
                            ctx.setLineDash([3, 3]);
                            ctx.strokeStyle = '#f85149';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(selSx, cvTop);
                            ctx.lineTo(selSx, cvTop + cvPlotH);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = '#f85149';
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('k=' + selK + ': CV=' + cvResults[closestIdx].mean.toFixed(3) + ' (SD=' + cvResults[closestIdx].se.toFixed(3) + ')', selSx, cvTop + cvPlotH + 12);

                            ctx.fillStyle = '#8b949e';
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('k (number of folds, log scale)', W / 2, cvTop + cvPlotH + 28);
                            for (var ki = 0; ki < kRange.length; ki++) {
                                if (kRange[ki] <= 5 || kRange[ki] === 10 || kRange[ki] === 20 || kRange[ki] === 50) {
                                    ctx.fillText(String(kRange[ki]), toCvSx(kRange[ki]), cvTop + cvPlotH + 12);
                                }
                            }
                        }

                        VizEngine.createSlider(controls, 'k', 2, 50, kVal.value, 1, function(v) {
                            kVal.value = Math.round(v);
                            draw();
                        });
                        VizEngine.createSlider(controls, 'degree', 1, 10, degreeVal.value, 1, function(v) {
                            degreeVal.value = Math.round(v);
                            draw();
                        });
                        VizEngine.createButton(controls, 'New Data', function() {
                            generateData();
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove the LOOCV shortcut formula for linear regression: \\(\\mathrm{CV}_{\\mathrm{LOO}} = \\frac{1}{n}\\sum_{i=1}^n \\left(\\frac{e_i}{1 - h_{ii}}\\right)^2\\). Start from the Sherman-Morrison formula for the leave-one-out fitted value.',
                    hint: 'Show that \\(\\hat{\\boldsymbol{\\beta}}_{(i)} = \\hat{\\boldsymbol{\\beta}} - (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{x}_i e_i / (1 - h_{ii})\\).',
                    solution: 'Let \\(\\hat{\\boldsymbol{\\beta}}\\) be the OLS estimate from all \\(n\\) observations. By the Sherman-Morrison-Woodbury identity, removing observation \\(i\\) gives \\((\\mathbf{X}_{(i)}^\\top \\mathbf{X}_{(i)})^{-1} = (\\mathbf{X}^\\top\\mathbf{X})^{-1} + \\frac{(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{x}_i\\mathbf{x}_i^\\top(\\mathbf{X}^\\top\\mathbf{X})^{-1}}{1 - h_{ii}}\\). Using this, \\(\\hat{\\boldsymbol{\\beta}}_{(i)} = \\hat{\\boldsymbol{\\beta}} - \\frac{(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{x}_i e_i}{1 - h_{ii}}\\). The leave-one-out prediction at \\(\\mathbf{x}_i\\) is \\(\\hat{y}_{i(i)} = \\mathbf{x}_i^\\top \\hat{\\boldsymbol{\\beta}}_{(i)} = \\hat{y}_i - \\frac{h_{ii} e_i}{1 - h_{ii}}\\). Therefore \\(y_i - \\hat{y}_{i(i)} = (y_i - \\hat{y}_i) + \\frac{h_{ii} e_i}{1 - h_{ii}} = e_i\\left(1 + \\frac{h_{ii}}{1-h_{ii}}\\right) = \\frac{e_i}{1 - h_{ii}}\\). Squaring and averaging: \\(\\mathrm{CV}_{\\mathrm{LOO}} = \\frac{1}{n}\\sum_{i=1}^n\\left(\\frac{e_i}{1-h_{ii}}\\right)^2\\).'
                },
                {
                    question: 'You compare a linear model (\\(p = 3\\)) and a GAM with 10 effective degrees of freedom using 10-fold CV repeated 5 times. The results (mean MSE and standard error) are: Linear: \\(2.45 \\pm 0.18\\); GAM: \\(2.31 \\pm 0.22\\). Using the one-standard-error rule, which model would you select? Justify your answer.',
                    hint: 'The one-standard-error rule selects the simplest model within one SE of the best CV error.',
                    solution: 'The GAM has the lower CV error (2.31 vs 2.45), but the one-standard-error rule asks whether the linear model is within one SE of the best (GAM) error. The threshold is \\(2.31 + 0.22 = 2.53\\). Since the linear model CV error of \\(2.45 < 2.53\\), the linear model falls within one standard error of the GAM. The one-standard-error rule would select the linear model (\\(p = 3\\)) because it is simpler and its prediction error is not statistically distinguishable from the more flexible GAM. The rationale is parsimony: when two models predict equally well (within sampling uncertainty), the simpler model is preferred because it is more interpretable, more stable, and less prone to overfitting on new data.'
                },
                {
                    question: 'Explain why LOOCV has low bias but high variance as an estimator of prediction error, while 5-fold CV has higher bias but lower variance. What is the source of the high variance in LOOCV?',
                    hint: 'Think about the correlation between the \\(n\\) leave-one-out estimates.',
                    solution: 'LOOCV trains on \\(n-1\\) observations, which is nearly the full dataset, so each left-out prediction closely approximates what would happen with the full model. This means the bias (difference between CV estimate and true EPE of the full-\\(n\\) model) is small. However, the \\(n\\) leave-one-out predictions are computed from training sets that overlap in \\(n-2\\) observations, making them highly correlated. The variance of the mean of \\(n\\) correlated random variables is approximately \\(\\sigma^2[(1-\\rho)/n + \\rho]\\), where \\(\\rho\\) is the average pairwise correlation. When \\(\\rho\\) is large (as in LOOCV), the variance does not decrease much with \\(n\\). In 5-fold CV, training sets share only 3/4 of their observations (instead of \\((n-2)/(n-1) \\approx 1\\)), so the fold predictions are less correlated. The bias is slightly higher because each fold trains on only \\(4n/5\\) observations, but the reduced correlation leads to substantially lower variance, making 5-fold or 10-fold CV more stable in practice.'
                }
            ]
        },

        // ============================================================
        // SECTION 6: Simulation-Based Model Checking
        // ============================================================
        {
            id: 'ch19-sec06',
            title: 'Simulation-Based Model Checking',
            content: `
<h2>10 &mdash; Posterior Predictive Checks and Simulation Envelopes</h2>

<h3>10.1 The Idea</h3>

<p>Simulation-based model checking asks: "If the model were true, would the observed data look typical?" This is operationalized by simulating replicated datasets from the fitted model and comparing summaries of the real data to the distribution of those summaries across simulations. This approach, championed by Gelman et al. (2013) in the Bayesian context as <em>posterior predictive checking</em>, is equally valuable in frequentist settings.</p>

<div class="env-block definition">
<div class="env-title">Definition 19.14 (Posterior Predictive Check)</div>
<div class="env-body"><p>Given a fitted model with parameters \\(\\hat{\\boldsymbol{\\theta}}\\) (or posterior draws \\(\\boldsymbol{\\theta}^{(s)}\\)):
<ol>
<li>For \\(s = 1, \\ldots, S\\): simulate a replicated dataset \\(\\mathbf{y}^{\\mathrm{rep}(s)}\\) from the model.</li>
<li>Choose a test quantity \\(T(\\mathbf{y})\\) that targets the aspect of the model you want to check.</li>
<li>Compare \\(T(\\mathbf{y}^{\\mathrm{obs}})\\) to the distribution \\(\\{T(\\mathbf{y}^{\\mathrm{rep}(1)}), \\ldots, T(\\mathbf{y}^{\\mathrm{rep}(S)})\\}\\).</li>
<li>The posterior predictive p-value is \\(p_B = P(T(\\mathbf{y}^{\\mathrm{rep}}) \\geq T(\\mathbf{y}^{\\mathrm{obs}}) \\mid \\mathbf{y})\\).</li>
</ol></p></div>
</div>

<h3>10.2 Choosing Test Quantities</h3>

<p>The power of simulation-based checking depends on choosing informative test quantities. Useful choices include:</p>

<ul>
<li><strong>Mean and variance:</strong> Check location and scale.</li>
<li><strong>Skewness and kurtosis:</strong> Check distributional shape.</li>
<li><strong>Maximum and minimum:</strong> Check tail behavior and outlier frequency.</li>
<li><strong>Proportion of zeros:</strong> For count data, check zero-inflation.</li>
<li><strong>Autocorrelation:</strong> For time series, check temporal structure.</li>
<li><strong>Chi-squared discrepancy:</strong> \\(T(\\mathbf{y}, \\boldsymbol{\\theta}) = \\sum (y_i - E[Y_i])^2 / \\mathrm{Var}(Y_i)\\), a general-purpose omnibus check.</li>
</ul>

<div class="env-block example">
<div class="env-title">Example 19.2 (Zero-Inflation Check for Poisson GLM)</div>
<div class="env-body">
<p>Fit a Poisson regression to species count data and observe that 35% of counts are zero. Simulate 1000 replicated datasets from the fitted Poisson model and compute the proportion of zeros in each. If the 95% interval of simulated zero-proportions is [0.18, 0.28], then the observed 0.35 lies well outside, providing strong evidence of zero-inflation. This motivates switching to a zero-inflated Poisson or hurdle model.</p>
</div>
</div>

<h3>10.3 Simulation Envelopes for Residual Plots</h3>

<div class="env-block definition">
<div class="env-title">Definition 19.15 (Simulation Envelope)</div>
<div class="env-body"><p>A simulation envelope for a Q-Q plot is constructed as follows:
<ol>
<li>Simulate \\(S\\) datasets from the fitted model.</li>
<li>For each simulated dataset, compute and sort the residuals.</li>
<li>At each order position \\(i\\), compute the pointwise \\(\\alpha/2\\) and \\(1-\\alpha/2\\) quantiles across the \\(S\\) simulations.</li>
<li>Connect these quantiles to form an envelope band.</li>
</ol>
If the observed Q-Q points fall within the envelope, the residuals are consistent with the model. Points outside the envelope indicate specific departures.</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Remark 19.5</div>
<div class="env-body"><p>Simulation envelopes are far more informative than the naive "compare to a straight line" approach for Q-Q plots, especially for GLMs with discrete responses where the theoretical distribution of residuals is not normal even under correct specification. The R package <code>DHARMa</code> implements this approach using randomized quantile residuals.</p></div>
</div>

<h3>10.4 Graphical Posterior Predictive Checks</h3>

<p>A powerful visual diagnostic overlays the observed data distribution with replicated-data distributions. For a density estimate, overlay \\(\\hat{f}(y^{\\mathrm{obs}})\\) on top of \\(\\hat{f}(y^{\\mathrm{rep}(1)}), \\ldots, \\hat{f}(y^{\\mathrm{rep}(S)})\\) drawn in light color. If the observed density is a "typical member" of the simulated ensemble, the model captures the data-generating process well.</p>

<div class="env-block theorem">
<div class="env-title">Proposition 19.7 (Calibration of Posterior Predictive p-values)</div>
<div class="env-body"><p>The posterior predictive p-value \\(p_B\\) is not uniformly distributed under the null (unlike classical p-values). It tends to be conservative: \\(P(p_B \\leq \\alpha) \\leq \\alpha\\) in general. This conservatism arises because \\(\\hat{\\boldsymbol{\\theta}}\\) is estimated from the same data used to compute \\(T(\\mathbf{y}^{\\mathrm{obs}})\\). Despite this, posterior predictive checks remain highly useful as exploratory diagnostic tools.</p></div>
</div>

<h3>10.5 Connecting the Tools</h3>

<div class="env-block roadmap">
<div class="env-title">Chapter Summary</div>
<div class="env-body"><p>This chapter has assembled a comprehensive toolkit for model validation:
<ul>
<li><strong>Residual diagnostics</strong> detect specific assumption violations (nonlinearity, heteroscedasticity, non-normality, influential points).</li>
<li><strong>Influence diagnostics</strong> identify observations or clusters that disproportionately affect conclusions.</li>
<li><strong>The bootstrap</strong> estimates sampling distributions and constructs confidence intervals without distributional assumptions.</li>
<li><strong>Permutation tests</strong> provide exact hypothesis tests under exchangeability.</li>
<li><strong>Cross-validation</strong> honestly estimates prediction error and guides model selection.</li>
<li><strong>Simulation-based checks</strong> assess overall model adequacy by asking whether the model can reproduce key features of the observed data.</li>
</ul>
Together, these methods ensure that statistical conclusions rest on solid empirical foundations, not just mathematical convenience.</p></div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'You fit a negative binomial regression to hospital readmission counts. To check the model, you simulate 500 replicated datasets and compute the proportion of zero counts in each. The observed proportion of zeros is 0.42. The simulated proportions have mean 0.39 and standard deviation 0.03, with the 2.5th and 97.5th percentiles at [0.33, 0.45]. Is the model adequate with respect to zero-inflation? Compute the posterior predictive p-value.',
                    hint: 'Compare the observed statistic to the simulated distribution.',
                    solution: 'The observed proportion of zeros (0.42) falls within the 95% simulation interval [0.33, 0.45], so the model adequately captures the zero-inflation pattern. The posterior predictive p-value (proportion of simulations with zero-proportion at least as extreme as observed) can be approximated as follows: the z-score is (0.42 - 0.39)/0.03 = 1.0, which is not extreme. If the simulated distribution is approximately normal, the two-sided p-value is approximately \\(2 \\times P(Z > 1) \\approx 2 \\times 0.159 = 0.318\\). More precisely, we count the proportion of simulations with zero-proportion \\(\\geq 0.42\\) or \\(\\leq 0.36\\) (symmetric about 0.39). A p-value well above 0.05 indicates no evidence of model inadequacy with respect to zeros. The negative binomial model, with its extra dispersion parameter, appears to handle the zero-counts appropriately, unlike the Poisson which would likely fail this check.'
                },
                {
                    question: 'Describe how you would construct a simulation envelope for a Q-Q plot of deviance residuals from a logistic regression. Why is this approach more appropriate than comparing to a standard normal Q-Q line for binary data?',
                    hint: 'Even under correct model specification, deviance residuals from logistic regression are not exactly normal.',
                    solution: 'Construction: (1) Fit the logistic regression to the observed data, obtaining fitted probabilities \\(\\hat{p}_i\\). (2) For \\(s = 1, \\ldots, S\\) (e.g., \\(S = 200\\)): simulate \\(y_i^{(s)} \\sim \\mathrm{Bernoulli}(\\hat{p}_i)\\), refit the logistic regression to the simulated data, and compute sorted deviance residuals \\(r_{(1)}^{(s)} \\leq \\cdots \\leq r_{(n)}^{(s)}\\). (3) At each order position \\(j\\), compute the 2.5th and 97.5th percentiles across simulations to form the envelope. (4) Plot the observed sorted residuals against normal quantiles, with the envelope band superimposed. This is more appropriate than comparing to a normal Q-Q line because: (a) for binary data, deviance residuals can only take two values per observation, producing a discrete, non-normal distribution even when the model is correct; (b) with many distinct covariate patterns, the residuals are approximately normal, but "approximately" can be misleading for small to moderate samples; (c) the simulation envelope shows what Q-Q variability looks like under the correct model, calibrating expectations and preventing false diagnosis of non-normality.'
                }
            ]
        }
    ]
});
