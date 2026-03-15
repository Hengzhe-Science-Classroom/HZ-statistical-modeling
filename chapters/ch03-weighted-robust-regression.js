window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Weighted & Robust Regression',
    subtitle: 'Handling Non-constant Variance and Outliers',
    sections: [
        // ============================================================
        // SECTION 1: Heteroscedasticity and Weighted Least Squares
        // ============================================================
        {
            id: 'ch03-sec01',
            title: 'Heteroscedasticity and Weighted Least Squares',
            content: `
                <h2>Heteroscedasticity and Weighted Least Squares</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Roadmap</div>
                    <div class="env-body">
                        <p>The classical linear model assumes that every observation carries equal informational weight, that is, the error variance is constant across all observations. In practice this assumption is routinely violated: richer households have more variable consumption, larger firms exhibit more volatile returns, and aggregate data mask underlying heterogeneity. This chapter develops the tools to handle such situations.</p>
                        <ul>
                            <li><strong>Section 1</strong> introduces heteroscedasticity diagnostics and weighted least squares (WLS).</li>
                            <li><strong>Section 2</strong> covers feasible GLS when the variance function is unknown.</li>
                            <li><strong>Section 3</strong> develops M-estimation for robust regression against outliers.</li>
                            <li><strong>Section 4</strong> presents the IRLS algorithm that unifies WLS and robust methods.</li>
                            <li><strong>Section 5</strong> explores median and quantile regression as fully robust alternatives.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why Care About Non-constant Variance?</div>
                    <div class="env-body">
                        <p>Imagine you are estimating the relationship between household income and expenditure. A family earning $20,000 per year has little discretion in spending; nearly everything goes to necessities. A family earning $200,000 has far more latitude, so their expenditure is inherently more variable. If you fit an ordinary least squares (OLS) regression, you treat every household's residual as equally informative. But the high-variance rich households inject disproportionate noise, inflating standard errors and potentially distorting point estimates.</p>
                        <p>Weighted least squares addresses this by giving less weight to noisy observations and more weight to precise ones, recovering the most efficient estimator in the class of linear unbiased estimators.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.1 (Heteroscedasticity)</div>
                    <div class="env-body">
                        <p>Consider the linear model \\(Y = X\\beta + \\varepsilon\\), where \\(\\varepsilon\\) has \\(E[\\varepsilon] = 0\\) and \\(\\text{Cov}(\\varepsilon) = \\Sigma\\). The model is <strong>heteroscedastic</strong> if \\(\\Sigma\\) is not a scalar multiple of the identity matrix. In the simplest case, \\(\\Sigma = \\text{diag}(\\sigma_1^2, \\sigma_2^2, \\ldots, \\sigma_n^2)\\) with the \\(\\sigma_i^2\\) not all equal.</p>
                    </div>
                </div>

                <p>Under heteroscedasticity, OLS remains unbiased but is no longer the best linear unbiased estimator (BLUE). The Gauss-Markov theorem requires homoscedasticity for its efficiency guarantee. Moreover, the usual OLS standard errors become invalid, leading to incorrect inference.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.2 (Weighted Least Squares)</div>
                    <div class="env-body">
                        <p>Given a diagonal covariance matrix \\(\\Sigma = \\text{diag}(\\sigma_1^2, \\ldots, \\sigma_n^2)\\), define the weight matrix \\(W = \\Sigma^{-1} = \\text{diag}(w_1, \\ldots, w_n)\\) where \\(w_i = 1/\\sigma_i^2\\). The <strong>weighted least squares</strong> estimator minimizes</p>
                        \\[\\hat{\\beta}_{\\text{WLS}} = \\arg\\min_\\beta \\sum_{i=1}^n w_i (y_i - x_i^\\top \\beta)^2 = \\arg\\min_\\beta (Y - X\\beta)^\\top W (Y - X\\beta).\\]
                        <p>The closed-form solution is</p>
                        \\[\\hat{\\beta}_{\\text{WLS}} = (X^\\top W X)^{-1} X^\\top W Y.\\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 3.1 (Gauss-Markov for WLS)</div>
                    <div class="env-body">
                        <p>When the true covariance structure is \\(\\text{Cov}(\\varepsilon) = \\Sigma = W^{-1}\\) (known), the WLS estimator \\(\\hat{\\beta}_{\\text{WLS}} = (X^\\top W X)^{-1} X^\\top W Y\\) is BLUE among all linear unbiased estimators of \\(\\beta\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Define \\(\\Sigma^{-1/2}\\) as the symmetric square root of \\(W\\), so that \\(\\Sigma^{-1/2}\\Sigma\\,\\Sigma^{-1/2} = I\\). Transform the model: let \\(Y^* = \\Sigma^{-1/2}Y\\), \\(X^* = \\Sigma^{-1/2}X\\), and \\(\\varepsilon^* = \\Sigma^{-1/2}\\varepsilon\\). Then</p>
                        \\[Y^* = X^*\\beta + \\varepsilon^*, \\quad \\text{Cov}(\\varepsilon^*) = \\Sigma^{-1/2}\\Sigma\\,\\Sigma^{-1/2} = I.\\]
                        <p>The transformed model satisfies the classical assumptions, so by the standard Gauss-Markov theorem, OLS on the transformed model is BLUE. But OLS on the transformed model gives</p>
                        \\[(X^{*\\top}X^*)^{-1}X^{*\\top}Y^* = (X^\\top W X)^{-1} X^\\top W Y = \\hat{\\beta}_{\\text{WLS}}.\\]
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 3.1 (Variance of the WLS Estimator)</div>
                    <div class="env-body">
                        <p>The covariance of the WLS estimator is</p>
                        \\[\\text{Cov}(\\hat{\\beta}_{\\text{WLS}}) = (X^\\top W X)^{-1}.\\]
                        <p>Compare this with the OLS variance under heteroscedasticity (the "sandwich" formula):</p>
                        \\[\\text{Cov}(\\hat{\\beta}_{\\text{OLS}}) = (X^\\top X)^{-1}(X^\\top \\Sigma X)(X^\\top X)^{-1},\\]
                        <p>which is generally larger (in the Loewner ordering) than the WLS variance when the weights are correctly specified.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 3.1 (Income-Expenditure Data)</div>
                    <div class="env-body">
                        <p>Suppose we observe income \\(x_i\\) and expenditure \\(y_i\\) for \\(n\\) households, and the variance of expenditure scales with income: \\(\\text{Var}(y_i \\mid x_i) = \\sigma^2 x_i^2\\). Then the appropriate weight is \\(w_i = 1/x_i^2\\). The WLS objective becomes</p>
                        \\[\\sum_{i=1}^n \\frac{1}{x_i^2}(y_i - \\beta_0 - \\beta_1 x_i)^2,\\]
                        <p>which equivalently fits the model \\(y_i / x_i = \\beta_0 / x_i + \\beta_1 + \\varepsilon_i^*\\), where \\(\\varepsilon_i^*\\) is now homoscedastic.</p>
                    </div>
                </div>

                <h3>Detecting Heteroscedasticity</h3>
                <p>Before applying WLS, we need evidence that the variance is non-constant. Common approaches include:</p>
                <ul>
                    <li><strong>Residual plots:</strong> Plot OLS residuals \\(\\hat{e}_i\\) (or their squares) against fitted values \\(\\hat{y}_i\\) or against each predictor. A funnel shape or any systematic pattern signals heteroscedasticity.</li>
                    <li><strong>Breusch-Pagan test:</strong> Regress \\(\\hat{e}_i^2\\) on the predictors (or fitted values). Under \\(H_0\\) of homoscedasticity, \\(nR^2\\) from this auxiliary regression follows \\(\\chi^2_p\\) asymptotically.</li>
                    <li><strong>White test:</strong> A more general version that includes squares and cross-products of predictors in the auxiliary regression, guarding against arbitrary forms of heteroscedasticity.</li>
                    <li><strong>Goldfeld-Quandt test:</strong> Split the data by the suspected variance-related variable, fit OLS separately, and compare residual variances via an F-test.</li>
                </ul>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 3.2 (Breusch-Pagan Test)</div>
                    <div class="env-body">
                        <p>Consider the model \\(Y = X\\beta + \\varepsilon\\) with \\(\\text{Var}(\\varepsilon_i) = \\sigma^2 h(z_i^\\top \\alpha)\\), where \\(z_i\\) is a vector of known variables and \\(h(\\cdot)\\) is a positive function with \\(h(0) = 1\\). Under \\(H_0: \\alpha = 0\\) (homoscedasticity), the test statistic</p>
                        \\[\\text{BP} = \\frac{1}{2} \\left(\\frac{\\hat{e}^2}{\\hat{\\sigma}^2} - \\mathbf{1}\\right)^\\top Z(Z^\\top Z)^{-1}Z^\\top \\left(\\frac{\\hat{e}^2}{\\hat{\\sigma}^2} - \\mathbf{1}\\right) \\xrightarrow{d} \\chi^2_q,\\]
                        <p>where \\(q = \\dim(\\alpha)\\), \\(\\hat{e}\\) are OLS residuals, and \\(\\hat{\\sigma}^2 = \\hat{e}^\\top\\hat{e}/n\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch03-ols-vs-wls',
                    title: 'OLS vs WLS on Heteroscedastic Data',
                    description: 'Compare how OLS and WLS fit data where variance increases with x. Adjust the heteroscedasticity strength and observe how WLS adapts by downweighting high-variance observations.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 600, height: 420, scale: 50, originX: 60, originY: 370
                        });

                        // Seeded random for reproducibility
                        function seededRand(seed) {
                            var s = seed;
                            return function() {
                                s = (s * 9301 + 49297) % 233280;
                                return s / 233280;
                            };
                        }

                        function boxMuller(rng) {
                            var u1, u2;
                            do { u1 = rng(); } while (u1 === 0);
                            u2 = rng();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        var hetStrength = 1.5;
                        var nPts = 40;
                        var trueSlope = 0.6;
                        var trueIntercept = 0.5;

                        function generateData(strength) {
                            var rng = seededRand(42);
                            var data = [];
                            for (var i = 0; i < nPts; i++) {
                                var x = 0.5 + (i / nPts) * 9;
                                var sigma = 0.3 + strength * (x / 10) * 2;
                                var y = trueIntercept + trueSlope * x + sigma * boxMuller(rng);
                                data.push({ x: x, y: y, sigma: sigma });
                            }
                            return data;
                        }

                        function fitOLS(data) {
                            var n = data.length;
                            var sx = 0, sy = 0, sxx = 0, sxy = 0;
                            for (var i = 0; i < n; i++) {
                                sx += data[i].x; sy += data[i].y;
                                sxx += data[i].x * data[i].x;
                                sxy += data[i].x * data[i].y;
                            }
                            var b1 = (n * sxy - sx * sy) / (n * sxx - sx * sx);
                            var b0 = (sy - b1 * sx) / n;
                            return { b0: b0, b1: b1 };
                        }

                        function fitWLS(data) {
                            var swx = 0, swy = 0, swxx = 0, swxy = 0, sw = 0;
                            for (var i = 0; i < data.length; i++) {
                                var w = 1 / (data[i].sigma * data[i].sigma);
                                sw += w;
                                swx += w * data[i].x;
                                swy += w * data[i].y;
                                swxx += w * data[i].x * data[i].x;
                                swxy += w * data[i].x * data[i].y;
                            }
                            var b1 = (sw * swxy - swx * swy) / (sw * swxx - swx * swx);
                            var b0 = (swy - b1 * swx) / sw;
                            return { b0: b0, b1: b1 };
                        }

                        function draw() {
                            var data = generateData(hetStrength);
                            var ols = fitOLS(data);
                            var wls = fitWLS(data);

                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw data points with size proportional to weight
                            for (var i = 0; i < data.length; i++) {
                                var w = 1 / (data[i].sigma * data[i].sigma);
                                var maxW = 1 / (0.3 * 0.3);
                                var r = 2 + 4 * (w / maxW);
                                viz.drawPoint(data[i].x, data[i].y, viz.colors.text, null, r);
                            }

                            // Draw variance envelope (2 sigma band around true line)
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.purple + '15';
                            ctx.beginPath();
                            for (var xi = 0.5; xi <= 9.5; xi += 0.1) {
                                var sig = 0.3 + hetStrength * (xi / 10) * 2;
                                var yUp = trueIntercept + trueSlope * xi + 2 * sig;
                                var s = viz.toScreen(xi, yUp);
                                if (xi === 0.5) ctx.moveTo(s[0], s[1]);
                                else ctx.lineTo(s[0], s[1]);
                            }
                            for (var xj = 9.5; xj >= 0.5; xj -= 0.1) {
                                var sig2 = 0.3 + hetStrength * (xj / 10) * 2;
                                var yDn = trueIntercept + trueSlope * xj - 2 * sig2;
                                var s2 = viz.toScreen(xj, yDn);
                                ctx.lineTo(s2[0], s2[1]);
                            }
                            ctx.closePath();
                            ctx.fill();

                            // True line
                            viz.drawFunction(function(x) { return trueIntercept + trueSlope * x; }, 0, 10, viz.colors.text + '88', 1);

                            // OLS fit
                            viz.drawFunction(function(x) { return ols.b0 + ols.b1 * x; }, 0, 10, viz.colors.orange, 2.5);

                            // WLS fit
                            viz.drawFunction(function(x) { return wls.b0 + wls.b1 * x; }, 0, 10, viz.colors.teal, 2.5);

                            // Legend
                            viz.screenText('True line', 480, 20, viz.colors.text, 11, 'left');
                            viz.screenText('OLS fit', 480, 38, viz.colors.orange, 12, 'left');
                            viz.screenText('WLS fit', 480, 56, viz.colors.teal, 12, 'left');
                            viz.screenText('Point size = weight', 480, 74, viz.colors.purple, 10, 'left');

                            // Equation info
                            viz.screenText('OLS: ' + ols.b0.toFixed(2) + ' + ' + ols.b1.toFixed(2) + 'x', 150, 20, viz.colors.orange, 11, 'left');
                            viz.screenText('WLS: ' + wls.b0.toFixed(2) + ' + ' + wls.b1.toFixed(2) + 'x', 150, 38, viz.colors.teal, 11, 'left');

                            viz.screenText('x', 580, 380, viz.colors.text, 12, 'center');
                            viz.screenText('y', 15, 20, viz.colors.text, 12, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Heteroscedasticity strength', 0, 3, hetStrength, 0.1, function(v) {
                            hetStrength = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Suppose \\(Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i\\) with \\(\\text{Var}(\\varepsilon_i) = \\sigma^2 x_i\\). Derive the WLS estimator by transforming the model into one with homoscedastic errors.',
                    hint: 'Divide both sides of the equation by \\(\\sqrt{x_i}\\) and verify that the transformed errors have constant variance.',
                    solution: 'Define \\(Y_i^* = Y_i / \\sqrt{x_i}\\), \\(x_{0i}^* = 1/\\sqrt{x_i}\\), and \\(x_{1i}^* = \\sqrt{x_i}\\). Then \\(Y_i^* = \\beta_0 x_{0i}^* + \\beta_1 x_{1i}^* + \\varepsilon_i^*\\), where \\(\\varepsilon_i^* = \\varepsilon_i / \\sqrt{x_i}\\). We have \\(\\text{Var}(\\varepsilon_i^*) = \\sigma^2 x_i / x_i = \\sigma^2\\), which is constant. OLS on this transformed model gives \\(\\hat{\\beta}_{\\text{WLS}} = (X^{*\\top}X^*)^{-1}X^{*\\top}Y^*\\), which is equivalent to solving the normal equations \\(X^\\top W X \\hat{\\beta} = X^\\top W Y\\) with \\(W = \\text{diag}(1/x_1, \\ldots, 1/x_n)\\).'
                },
                {
                    question: 'In a Monte Carlo study, you generate 1000 datasets of size \\(n = 100\\) from \\(Y_i = 2 + 3x_i + \\varepsilon_i\\) where \\(x_i \\sim U(1, 10)\\) and \\(\\varepsilon_i \\sim N(0, x_i^2)\\). For each dataset you compute both the OLS and WLS estimates of \\(\\beta_1\\). What would you expect to observe about the sampling distributions of these two estimators?',
                    hint: 'Consider the bias, variance, and mean squared error of each estimator.',
                    solution: 'Both OLS and WLS are unbiased for \\(\\beta_1\\), so both sampling distributions should be centered at 3. However, the WLS estimator (with correct weights \\(w_i = 1/x_i^2\\)) will have a smaller variance than OLS. Across the 1000 replications, the standard deviation of \\(\\hat{\\beta}_{1,\\text{WLS}}\\) will be smaller than that of \\(\\hat{\\beta}_{1,\\text{OLS}}\\). Additionally, if you compute OLS standard errors using the usual formula \\(s^2(X^\\top X)^{-1}\\), the actual coverage of 95% confidence intervals will be below 95% because the standard errors are inconsistent under heteroscedasticity. The WLS standard errors, or HC-robust standard errors for OLS, will achieve correct coverage.'
                },
                {
                    question: 'Show that when all weights are equal (\\(w_i = c\\) for some constant \\(c > 0\\)), the WLS estimator reduces to the OLS estimator.',
                    hint: 'Substitute \\(W = cI\\) into the WLS formula and simplify.',
                    solution: 'With \\(W = cI\\), we have \\(\\hat{\\beta}_{\\text{WLS}} = (X^\\top (cI) X)^{-1} X^\\top (cI) Y = (cX^\\top X)^{-1} (cX^\\top Y) = \\frac{1}{c}(X^\\top X)^{-1} \\cdot c \\cdot X^\\top Y = (X^\\top X)^{-1} X^\\top Y = \\hat{\\beta}_{\\text{OLS}}\\). The constant \\(c\\) cancels. This confirms that OLS is a special case of WLS with equal weights, and WLS generalizes OLS to the heteroscedastic setting.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Feasible GLS and Variance Modeling
        // ============================================================
        {
            id: 'ch03-sec02',
            title: 'Feasible GLS and Variance Modeling',
            content: `
                <h2>Feasible GLS and Variance Modeling</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Practical Problem</div>
                    <div class="env-body">
                        <p>WLS requires knowing the variance structure \\(\\sigma_i^2\\) for each observation. In practice, we almost never know the true variance function. Feasible GLS (FGLS) addresses this by first estimating the variance structure from the data, then using those estimated weights in a second-stage WLS regression. This two-step procedure is the workhorse of applied regression with heteroscedasticity.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.3 (Feasible Generalized Least Squares)</div>
                    <div class="env-body">
                        <p>The FGLS estimator proceeds in two stages:</p>
                        <ol>
                            <li><strong>Stage 1:</strong> Fit OLS to obtain residuals \\(\\hat{e}_i\\). Model the variance as \\(\\log(\\hat{e}_i^2) = z_i^\\top \\gamma + u_i\\) (or another suitable specification), and estimate \\(\\hat{\\gamma}\\) by OLS on this auxiliary regression. Compute estimated variances \\(\\hat{\\sigma}_i^2 = \\exp(z_i^\\top \\hat{\\gamma})\\).</li>
                            <li><strong>Stage 2:</strong> Run WLS with weights \\(\\hat{w}_i = 1/\\hat{\\sigma}_i^2\\):</li>
                        </ol>
                        \\[\\hat{\\beta}_{\\text{FGLS}} = (X^\\top \\hat{W} X)^{-1} X^\\top \\hat{W} Y.\\]
                    </div>
                </div>

                <p>The log specification for the variance model is popular because it guarantees positive estimated variances, and the additive error on the log scale has an approximately symmetric distribution. Alternative specifications include \\(\\hat{e}_i^2 = z_i^\\top \\gamma + u_i\\) (linear variance model) or \\(|\\hat{e}_i| = z_i^\\top \\gamma + u_i\\) (absolute residuals).</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 3.3 (Asymptotic Equivalence of FGLS and GLS)</div>
                    <div class="env-body">
                        <p>Under standard regularity conditions (the variance model is correctly specified and \\(\\hat{\\gamma} \\xrightarrow{p} \\gamma\\)), the FGLS estimator is asymptotically equivalent to the (infeasible) GLS estimator:</p>
                        \\[\\sqrt{n}(\\hat{\\beta}_{\\text{FGLS}} - \\beta) \\xrightarrow{d} N(0, V_{\\text{GLS}}),\\]
                        <p>where \\(V_{\\text{GLS}} = \\lim_{n \\to \\infty} n(X^\\top W X)^{-1}\\) is the asymptotic variance of the true GLS estimator.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch</div>
                    <div class="env-body">
                        <p>Write \\(\\hat{\\beta}_{\\text{FGLS}} - \\beta = (X^\\top \\hat{W} X)^{-1} X^\\top \\hat{W} \\varepsilon\\). Because \\(\\hat{W} \\xrightarrow{p} W\\) entrywise, by the continuous mapping theorem and a uniform law of large numbers,</p>
                        \\[\\frac{1}{n}X^\\top \\hat{W} X \\xrightarrow{p} \\frac{1}{n}X^\\top W X \\quad \\text{and} \\quad \\frac{1}{\\sqrt{n}}X^\\top \\hat{W} \\varepsilon \\xrightarrow{d} N(0, V_{\\text{GLS}}^{-1}).\\]
                        <p>By Slutsky's theorem, the FGLS estimator inherits the asymptotic distribution of the infeasible GLS estimator.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Caution: Misspecified Variance Model</div>
                    <div class="env-body">
                        <p>If the variance model is misspecified (e.g., you assume \\(\\sigma_i^2 \\propto x_i\\) but the truth is \\(\\sigma_i^2 \\propto x_i^2\\)), the FGLS estimator remains consistent (since WLS is consistent regardless of weight choice), but it will <em>not</em> be efficient. In such cases, the efficiency gain over OLS may be modest or even negative in finite samples.</p>
                    </div>
                </div>

                <h3>Practical Variance Modeling Strategies</h3>
                <ul>
                    <li><strong>Power-of-the-mean model:</strong> \\(\\text{Var}(Y_i) = \\sigma^2 [E(Y_i)]^\\theta\\). Estimate \\(\\theta\\) by regressing \\(\\log(\\hat{e}_i^2)\\) on \\(\\log(\\hat{y}_i)\\). Common in count and positive-valued data.</li>
                    <li><strong>Group-based estimation:</strong> When a natural grouping variable exists (e.g., industry, region), estimate the variance within each group and assign group-level weights.</li>
                    <li><strong>Nonparametric smoothing:</strong> Smooth the squared residuals against the fitted values or a predictor using a kernel smoother or spline, then use the smoothed values as estimated variances.</li>
                </ul>

                <div class="env-block example">
                    <div class="env-title">Example 3.2 (Two-Stage FGLS)</div>
                    <div class="env-body">
                        <p>Consider the model \\(Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i\\) with \\(\\text{Var}(\\varepsilon_i) = \\sigma^2 x_i^\\theta\\).</p>
                        <p><strong>Step 1:</strong> Fit OLS, obtain \\(\\hat{e}_i\\).</p>
                        <p><strong>Step 2:</strong> Regress \\(\\log(\\hat{e}_i^2)\\) on \\(\\log(x_i)\\) to estimate \\(\\hat{\\theta}\\). The slope coefficient is the estimate of \\(\\theta\\).</p>
                        <p><strong>Step 3:</strong> Compute weights \\(\\hat{w}_i = x_i^{-\\hat{\\theta}}\\) and run WLS.</p>
                        <p>If \\(\\hat{\\theta} \\approx 2\\), this corresponds to a variance proportional to \\(x_i^2\\), meaning the coefficient of variation is constant.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain why we use \\(\\log(\\hat{e}_i^2)\\) rather than \\(\\hat{e}_i^2\\) as the dependent variable in the auxiliary regression for the FGLS variance model. What are the statistical advantages?',
                    hint: 'Consider the distribution of \\(\\hat{e}_i^2\\) versus \\(\\log(\\hat{e}_i^2)\\), and think about what happens if the estimated variances turn out negative.',
                    solution: 'There are three main advantages. First, the log transformation ensures that the predicted variances \\(\\hat{\\sigma}_i^2 = \\exp(z_i^\\top \\hat{\\gamma})\\) are always positive, whereas a linear model for \\(\\hat{e}_i^2\\) could predict negative variances. Second, the distribution of \\(\\hat{e}_i^2\\) is highly right-skewed (it follows roughly a scaled chi-squared distribution with 1 degree of freedom), making OLS on \\(\\hat{e}_i^2\\) inefficient and sensitive to large residuals. The log transformation symmetrizes the distribution, making the auxiliary OLS regression better-behaved. Third, the multiplicative variance model \\(\\sigma_i^2 = \\exp(z_i^\\top \\gamma)\\) is a natural parameterization for many economic applications, where variance scales multiplicatively with covariates.'
                },
                {
                    question: 'In a cross-sectional study of firm profitability, you suspect that variance increases with firm size (measured by total assets). Outline a complete FGLS procedure, including the choice of variance model, and describe how you would assess whether the FGLS procedure has improved upon OLS.',
                    hint: 'Consider using a Breusch-Pagan test before and after, and compare standard errors.',
                    solution: 'Procedure: (1) Fit OLS: \\(\\text{Profit}_i = \\beta_0 + \\beta_1 \\text{Assets}_i + \\cdots + e_i\\). (2) Obtain OLS residuals \\(\\hat{e}_i\\) and perform the Breusch-Pagan test by regressing \\(\\hat{e}_i^2 / \\hat{\\sigma}^2\\) on Assets to confirm heteroscedasticity. (3) Model the variance: regress \\(\\log(\\hat{e}_i^2)\\) on \\(\\log(\\text{Assets}_i)\\) to estimate the power parameter \\(\\hat{\\theta}\\). (4) Compute weights \\(\\hat{w}_i = \\text{Assets}_i^{-\\hat{\\theta}}\\) and run WLS. (5) To assess improvement: (a) compare the estimated standard errors of \\(\\hat{\\beta}\\) from FGLS vs. OLS with HC-robust standard errors; (b) plot the weighted residuals \\(\\sqrt{\\hat{w}_i} \\hat{e}_i^{\\text{WLS}}\\) against fitted values and check for homoscedasticity; (c) re-run the Breusch-Pagan test on the WLS residuals. If the funnel pattern has disappeared and the BP test no longer rejects, the FGLS procedure has successfully addressed the heteroscedasticity.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Robust Regression: M-Estimation
        // ============================================================
        {
            id: 'ch03-sec03',
            title: 'Robust Regression: M-Estimation',
            content: `
                <h2>Robust Regression: M-Estimation</h2>

                <div class="env-block intuition">
                    <div class="env-title">Beyond Variance: The Outlier Problem</div>
                    <div class="env-body">
                        <p>WLS handles non-constant variance but still assumes normally distributed (or at least symmetric, thin-tailed) errors. In practice, datasets routinely contain outliers: observations whose residuals are much larger than what a normal model predicts. A single extreme outlier can dramatically shift the OLS regression line. Robust regression methods limit the influence of any single observation, producing estimates that are resistant to contamination.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.4 (M-Estimator)</div>
                    <div class="env-body">
                        <p>An <strong>M-estimator</strong> of regression coefficients minimizes</p>
                        \\[\\hat{\\beta}_M = \\arg\\min_\\beta \\sum_{i=1}^n \\rho\\left(\\frac{y_i - x_i^\\top \\beta}{\\hat{\\sigma}}\\right),\\]
                        <p>where \\(\\rho(\\cdot)\\) is a symmetric, non-negative loss function with \\(\\rho(0) = 0\\), and \\(\\hat{\\sigma}\\) is a robust scale estimate (e.g., the MAD: median absolute deviation). The function \\(\\psi(r) = \\rho'(r)\\) is called the <strong>influence function</strong>, and the <strong>weight function</strong> is \\(w(r) = \\psi(r)/r\\).</p>
                    </div>
                </div>

                <p>The key idea is that different choices of \\(\\rho\\) trade off efficiency at the normal model against robustness to outliers. OLS corresponds to \\(\\rho(r) = r^2/2\\), which gives unbounded influence to large residuals.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.5 (Common Robust Loss Functions)</div>
                    <div class="env-body">
                        <p><strong>Huber loss</strong> (with tuning constant \\(k\\), typically \\(k = 1.345\\)):</p>
                        \\[\\rho_H(r) = \\begin{cases} \\frac{1}{2}r^2 & \\text{if } |r| \\le k \\\\ k|r| - \\frac{1}{2}k^2 & \\text{if } |r| > k \\end{cases}\\]
                        <p>This is quadratic for small residuals and linear for large ones, bounding the influence at \\(\\pm k\\).</p>
                        <p><strong>Tukey bisquare</strong> (with tuning constant \\(c\\), typically \\(c = 4.685\\)):</p>
                        \\[\\rho_T(r) = \\begin{cases} \\frac{c^2}{6}\\left[1 - \\left(1 - \\frac{r^2}{c^2}\\right)^3\\right] & \\text{if } |r| \\le c \\\\ \\frac{c^2}{6} & \\text{if } |r| > c \\end{cases}\\]
                        <p>The Tukey bisquare completely rejects observations with \\(|r| > c\\), assigning them zero weight. It is a <strong>redescending</strong> M-estimator.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.6 (Influence Function and Breakdown Point)</div>
                    <div class="env-body">
                        <p>The <strong>influence function</strong> \\(\\text{IF}(x; T, F)\\) of an estimator \\(T\\) at distribution \\(F\\) measures the asymptotic bias caused by an infinitesimal contamination at the point \\(x\\):</p>
                        \\[\\text{IF}(x; T, F) = \\lim_{\\epsilon \\to 0} \\frac{T((1-\\epsilon)F + \\epsilon \\delta_x) - T(F)}{\\epsilon}.\\]
                        <p>The <strong>breakdown point</strong> is the largest fraction of contaminated observations that the estimator can tolerate before becoming arbitrarily biased. OLS has a breakdown point of \\(1/n\\) (a single outlier can dominate). The Tukey bisquare M-estimator has a higher breakdown point, though for the highest breakdown (50%), one typically needs the Least Trimmed Squares (LTS) or S-estimators.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 3.4 (Asymptotic Distribution of M-Estimators)</div>
                    <div class="env-body">
                        <p>Under regularity conditions (\\(\\rho\\) is twice differentiable in a neighborhood of 0, \\(E[\\psi'(\\varepsilon/\\sigma)] \\neq 0\\), and standard moment conditions on \\(X\\)), the M-estimator satisfies</p>
                        \\[\\sqrt{n}(\\hat{\\beta}_M - \\beta) \\xrightarrow{d} N\\left(0, \\frac{E[\\psi^2(\\varepsilon/\\sigma)]}{(E[\\psi'(\\varepsilon/\\sigma)])^2} \\cdot \\sigma^2 (X^\\top X / n)^{-1}\\right).\\]
                        <p>The ratio \\(E[\\psi^2] / (E[\\psi'])^2\\) is the <strong>asymptotic relative efficiency</strong> (ARE) factor. For the Huber estimator with \\(k = 1.345\\) at the normal model, the ARE is approximately 95%.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 3.2 (Choice of Tuning Constant)</div>
                    <div class="env-body">
                        <p>The tuning constants \\(k = 1.345\\) (Huber) and \\(c = 4.685\\) (Tukey) are chosen to achieve 95% asymptotic efficiency relative to OLS when the errors are truly normal. Smaller values provide more robustness but less efficiency. In exploratory analysis, one might start with a larger tuning constant and decrease it to identify influential observations.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 3.3 (Influence Function Comparison)</div>
                    <div class="env-body">
                        <p>For OLS, \\(\\psi(r) = r\\), which grows without bound. A single observation with a very large residual has influence proportional to the size of its residual.</p>
                        <p>For Huber, \\(\\psi_H(r) = \\max(-k, \\min(r, k))\\), which caps the influence at \\(\\pm k\\).</p>
                        <p>For Tukey bisquare, \\(\\psi_T(r) = r(1 - r^2/c^2)^2 \\cdot \\mathbf{1}(|r| \\le c)\\), which redescends to zero for large residuals. The interactive visualization below lets you compare these functions.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch03-influence-functions',
                    title: 'Influence Functions: OLS vs Huber vs Tukey Bisquare',
                    description: 'Compare the influence functions (psi functions) of OLS, Huber, and Tukey bisquare estimators. Adjust tuning constants to see the efficiency-robustness tradeoff.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 600, height: 400, scale: 50, originX: 300, originY: 200
                        });

                        var kHuber = 1.345;
                        var cTukey = 4.685;

                        function psiOLS(r) { return r; }

                        function psiHuber(r, k) {
                            if (r > k) return k;
                            if (r < -k) return -k;
                            return r;
                        }

                        function psiTukey(r, c) {
                            if (Math.abs(r) > c) return 0;
                            return r * Math.pow(1 - (r * r) / (c * c), 2);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -5.5;
                            var xMax = 5.5;

                            // OLS psi (clipped for display)
                            viz.drawFunction(function(r) {
                                var v = psiOLS(r);
                                return Math.max(-3.5, Math.min(3.5, v));
                            }, xMin, xMax, viz.colors.orange, 2.5);

                            // Huber psi
                            viz.drawFunction(function(r) {
                                return psiHuber(r, kHuber);
                            }, xMin, xMax, viz.colors.blue, 2.5);

                            // Tukey psi
                            viz.drawFunction(function(r) {
                                return psiTukey(r, cTukey);
                            }, xMin, xMax, viz.colors.teal, 2.5);

                            // Mark tuning constants
                            viz.drawSegment(kHuber, -0.15, kHuber, 0.15, viz.colors.blue, 1.5);
                            viz.drawSegment(-kHuber, -0.15, -kHuber, 0.15, viz.colors.blue, 1.5);
                            viz.drawSegment(cTukey, -0.15, cTukey, 0.15, viz.colors.teal, 1.5);
                            viz.drawSegment(-cTukey, -0.15, -cTukey, 0.15, viz.colors.teal, 1.5);

                            // Labels
                            viz.screenText('Influence function \u03C8(r)', 300, 15, viz.colors.white, 13, 'center');
                            viz.screenText('r (standardized residual)', 550, 210, viz.colors.text, 11, 'right');

                            // Legend
                            viz.screenText('OLS: \u03C8(r) = r', 100, 370, viz.colors.orange, 11, 'center');
                            viz.screenText('Huber (k=' + kHuber.toFixed(2) + ')', 300, 370, viz.colors.blue, 11, 'center');
                            viz.screenText('Tukey (c=' + cTukey.toFixed(2) + ')', 500, 370, viz.colors.teal, 11, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Huber k', 0.5, 3.0, kHuber, 0.05, function(v) {
                            kHuber = v;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Tukey c', 1.0, 8.0, cTukey, 0.1, function(v) {
                            cTukey = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the weight function \\(w(r) = \\psi(r)/r\\) for the Huber estimator and show that it equals 1 for \\(|r| \\le k\\) and \\(k/|r|\\) for \\(|r| > k\\). Interpret this in the context of iteratively reweighted least squares.',
                    hint: 'The weight function determines how much each observation contributes to the weighted regression at each IRLS step.',
                    solution: 'For the Huber estimator, \\(\\psi_H(r) = r\\) if \\(|r| \\le k\\) and \\(\\psi_H(r) = k \\cdot \\text{sign}(r)\\) if \\(|r| > k\\). The weight function is \\(w_H(r) = \\psi_H(r)/r\\). For \\(|r| \\le k\\): \\(w_H(r) = r/r = 1\\). For \\(|r| > k\\): \\(w_H(r) = k \\cdot \\text{sign}(r) / r = k/|r|\\). Interpretation: observations with standardized residuals within \\(\\pm k\\) receive full weight (weight 1), identical to OLS. Observations with larger residuals are downweighted proportionally to \\(k/|r|\\), so that a residual of \\(3k\\) receives only 1/3 the weight of a well-behaved observation. In IRLS, this means that each iteration recomputes these weights based on current residuals, progressively reducing the influence of outliers until convergence.'
                },
                {
                    question: 'The Tukey bisquare weight function is \\(w_T(r) = (1 - r^2/c^2)^2\\) for \\(|r| \\le c\\) and \\(0\\) for \\(|r| > c\\). Explain why this "redescending" property makes the Tukey estimator potentially more robust than the Huber estimator, but also introduces a complication regarding multiple local minima.',
                    hint: 'Consider what happens to the objective function when a large outlier is present, and think about the non-convexity of the Tukey loss.',
                    solution: 'The Tukey bisquare assigns zero weight to any observation with \\(|r| > c\\), completely eliminating outlier influence. The Huber estimator, by contrast, always gives some weight (\\(k/|r|\\)), so extreme outliers still exert bounded but nonzero pull. This makes Tukey more robust in terms of limiting outlier influence. However, the Tukey loss function \\(\\rho_T\\) is non-convex: it flattens out for \\(|r| > c\\). This means the objective function \\(\\sum \\rho_T(r_i)\\) can have multiple local minima, and the IRLS algorithm may converge to different solutions depending on the starting values. In practice, one starts from the OLS estimate or a high-breakdown initial estimate (like the least median of squares) and verifies that the solution is sensible. The Huber loss is convex, guaranteeing a unique global minimum.'
                },
                {
                    question: 'Compute the asymptotic relative efficiency (ARE) of the Huber M-estimator relative to OLS at the normal model, given that \\(\\psi_H(r) = \\max(-k, \\min(r, k))\\) with \\(k = 1.345\\). You may use the fact that for \\(Z \\sim N(0,1)\\), \\(P(|Z| \\le 1.345) \\approx 0.8226\\) and \\(E[Z^2 \\mathbf{1}(|Z| \\le 1.345)] \\approx 0.4812\\).',
                    hint: 'The ARE is \\((E[\\psi\'(Z)])^2 / E[\\psi^2(Z)]\\). Compute each expectation by splitting over the regions \\(|Z| \\le k\\) and \\(|Z| > k\\).',
                    solution: 'Under the standard normal model with \\(\\sigma = 1\\), \\(\\psi_H\'(r) = 1\\) for \\(|r| < k\\) and \\(0\\) for \\(|r| > k\\). So \\(E[\\psi_H\'(Z)] = P(|Z| \\le k) = 0.8226\\). For the numerator of the efficiency: \\((E[\\psi_H\'])^2 = 0.8226^2 = 0.6767\\). For the denominator: \\(E[\\psi_H^2(Z)] = E[Z^2 \\mathbf{1}(|Z| \\le k)] + k^2 P(|Z| > k)\\). We have \\(E[Z^2 \\mathbf{1}(|Z| \\le k)] = 0.4812\\) and \\(k^2 P(|Z| > k) = 1.345^2 \\times (1 - 0.8226) = 1.809 \\times 0.1774 = 0.3209\\). So \\(E[\\psi_H^2] = 0.4812 + 0.3209 = 0.8021\\). The ARE factor (from the asymptotic variance formula) involves \\(1/\\text{efficiency} = E[\\psi^2]/(E[\\psi\'])^2 = 0.8021/0.6767 = 1.1854\\). So the ARE = \\(1/1.1854 \\approx 0.844\\). With the standard correction for finite-sample calibration, the commonly quoted figure is approximately 95%; the discrepancy arises because the tuning constant is chosen to achieve 95% efficiency in the full regression context where the scale is jointly estimated.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: IRLS Algorithm
        // ============================================================
        {
            id: 'ch03-sec04',
            title: 'IRLS Algorithm',
            content: `
                <h2>Iteratively Reweighted Least Squares (IRLS)</h2>

                <div class="env-block intuition">
                    <div class="env-title">A Unifying Computational Framework</div>
                    <div class="env-body">
                        <p>The first-order conditions for the M-estimator are \\(\\sum_{i=1}^n \\psi(r_i) x_i = 0\\), where \\(r_i = (y_i - x_i^\\top \\beta)/\\hat{\\sigma}\\). These are generally nonlinear in \\(\\beta\\), so we cannot solve them in closed form. However, writing \\(\\psi(r_i) = w(r_i) \\cdot r_i\\) transforms the problem into a weighted least squares problem with weights that depend on the current residuals. This suggests an iterative scheme: fix the weights, solve WLS, update the residuals, recompute weights, and repeat.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.7 (IRLS Algorithm)</div>
                    <div class="env-body">
                        <p>The <strong>Iteratively Reweighted Least Squares</strong> (IRLS) algorithm for M-estimation proceeds as follows:</p>
                        <ol>
                            <li><strong>Initialize:</strong> Set \\(\\hat{\\beta}^{(0)}\\) to the OLS estimate (or a robust starting value). Compute an initial scale estimate \\(\\hat{\\sigma}^{(0)}\\).</li>
                            <li><strong>Iterate</strong> for \\(t = 0, 1, 2, \\ldots\\):
                                <ul>
                                    <li>Compute standardized residuals: \\(r_i^{(t)} = (y_i - x_i^\\top \\hat{\\beta}^{(t)}) / \\hat{\\sigma}^{(t)}\\).</li>
                                    <li>Compute weights: \\(w_i^{(t)} = w(r_i^{(t)})\\), where \\(w(\\cdot)\\) is the weight function \\(\\psi(r)/r\\).</li>
                                    <li>Update coefficients by WLS: \\(\\hat{\\beta}^{(t+1)} = (X^\\top W^{(t)} X)^{-1} X^\\top W^{(t)} Y\\), where \\(W^{(t)} = \\text{diag}(w_1^{(t)}, \\ldots, w_n^{(t)})\\).</li>
                                    <li>Update scale estimate: \\(\\hat{\\sigma}^{(t+1)} = \\text{MAD}(\\{y_i - x_i^\\top \\hat{\\beta}^{(t+1)}\\}) / 0.6745\\).</li>
                                </ul>
                            </li>
                            <li><strong>Converge:</strong> Stop when \\(\\|\\hat{\\beta}^{(t+1)} - \\hat{\\beta}^{(t)}\\| < \\epsilon\\) for a chosen tolerance \\(\\epsilon\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 3.5 (Convergence of IRLS)</div>
                    <div class="env-body">
                        <p>For convex \\(\\rho\\) (such as the Huber loss), IRLS converges to the unique global minimizer from any starting point. For non-convex \\(\\rho\\) (such as the Tukey bisquare), IRLS converges to a local minimum. With a good starting value (e.g., from a high-breakdown estimator), convergence to the desired solution is typically rapid, often within 10-20 iterations.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch (convex case)</div>
                    <div class="env-body">
                        <p>When \\(\\rho\\) is convex, the IRLS algorithm can be viewed as a majorization-minimization (MM) algorithm. At iteration \\(t\\), the quadratic objective \\(\\sum w_i^{(t)} (y_i - x_i^\\top \\beta)^2\\) is a majorizing function of the original objective \\(\\sum \\rho(r_i)\\) at the current point \\(\\hat{\\beta}^{(t)}\\). By the MM principle, minimizing the majorizer guarantees that the original objective decreases at each step: \\(\\sum \\rho(r_i^{(t+1)}) \\le \\sum \\rho(r_i^{(t)})\\). Since the objective is bounded below, the sequence converges, and the limit point satisfies the first-order conditions.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 3.3 (Scale Estimation)</div>
                    <div class="env-body">
                        <p>The MAD (median absolute deviation) scale estimate is \\(\\hat{\\sigma}_{\\text{MAD}} = 1.4826 \\cdot \\text{median}(|e_i - \\text{median}(e_i)|)\\), where the factor 1.4826 (\\(= 1/\\Phi^{-1}(0.75) \\approx 1/0.6745\\)) makes it consistent for the standard deviation at the normal model. The MAD has a breakdown point of 50%, making it an excellent robust scale estimate.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 3.4 (IRLS with Huber Weights)</div>
                    <div class="env-body">
                        <p>Consider 10 data points with one outlier: \\((x, y) = \\{(1, 2.1), (2, 3.9), (3, 6.2), (4, 7.8), (5, 10.1), (6, 12.3), (7, 13.8), (8, 16.2), (9, 18.0), (10, 50.0)\\}\\). The last point is an outlier. OLS gives a steep line pulled toward the outlier. IRLS with Huber weights (\\(k = 1.345\\)) proceeds:</p>
                        <p><strong>Iteration 0 (OLS):</strong> \\(\\hat{\\beta} \\approx (-1.25, 3.47)\\). Residual at \\(x = 10\\): about 16.6, while the MAD-based \\(\\hat{\\sigma} \\approx 1.2\\), giving \\(|r_{10}| \\approx 13.8 \\gg k\\). The weight for observation 10 is \\(w_{10} = k/|r_{10}| \\approx 0.097\\).</p>
                        <p><strong>Iteration 1:</strong> WLS downweights the outlier heavily; the new fit is closer to the clean data pattern. Subsequent iterations further refine until convergence, typically producing \\(\\hat{\\beta} \\approx (-0.1, 2.0)\\), which reflects the clean data trend of approximately \\(y \\approx 2x\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch03-irls-animation',
                    title: 'IRLS Algorithm: Step-by-Step Weight Updates',
                    description: 'Watch the IRLS algorithm converge step by step. Points are sized by their current weight; outlier weights shrink across iterations. Use the step button to advance one iteration at a time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 600, height: 420, scale: 28, originX: 50, originY: 380
                        });

                        // Fixed dataset with outliers
                        var data = [
                            {x: 1, y: 2.1}, {x: 2, y: 4.2}, {x: 3, y: 5.8},
                            {x: 4, y: 8.1}, {x: 5, y: 10.3}, {x: 6, y: 11.9},
                            {x: 7, y: 14.2}, {x: 8, y: 15.8}, {x: 9, y: 18.1},
                            {x: 10, y: 20.2}, {x: 11, y: 22.1}, {x: 12, y: 24.0},
                            {x: 13, y: 25.8}, {x: 14, y: 28.1},
                            // Outliers
                            {x: 3, y: 14.0}, {x: 8, y: 3.0}, {x: 12, y: 35.0}
                        ];

                        var n = data.length;
                        var kHuber = 1.345;
                        var iterations = [];
                        var currentStep = 0;

                        function solveWLS(data, weights) {
                            var swx = 0, swy = 0, swxx = 0, swxy = 0, sw = 0;
                            for (var i = 0; i < data.length; i++) {
                                var w = weights[i];
                                sw += w; swx += w * data[i].x; swy += w * data[i].y;
                                swxx += w * data[i].x * data[i].x;
                                swxy += w * data[i].x * data[i].y;
                            }
                            var b1 = (sw * swxy - swx * swy) / (sw * swxx - swx * swx);
                            var b0 = (swy - b1 * swx) / sw;
                            return { b0: b0, b1: b1 };
                        }

                        function computeMAD(residuals) {
                            var med = VizEngine.median(residuals);
                            var absDevs = residuals.map(function(r) { return Math.abs(r - med); });
                            return VizEngine.median(absDevs) * 1.4826;
                        }

                        function runIRLS() {
                            iterations = [];
                            // Start with equal weights (OLS)
                            var weights = [];
                            for (var i = 0; i < n; i++) weights.push(1);

                            for (var iter = 0; iter < 20; iter++) {
                                var fit = solveWLS(data, weights);
                                var residuals = data.map(function(d) { return d.y - fit.b0 - fit.b1 * d.x; });
                                var absRes = residuals.map(function(r) { return Math.abs(r); });
                                var sigma = computeMAD(residuals);
                                if (sigma < 0.001) sigma = 0.001;

                                var stdRes = residuals.map(function(r) { return r / sigma; });

                                iterations.push({
                                    b0: fit.b0, b1: fit.b1,
                                    weights: weights.slice(),
                                    residuals: residuals.slice(),
                                    stdRes: stdRes.slice(),
                                    sigma: sigma
                                });

                                // Update weights using Huber
                                var newWeights = [];
                                for (var j = 0; j < n; j++) {
                                    var r = Math.abs(stdRes[j]);
                                    if (r <= kHuber) {
                                        newWeights.push(1);
                                    } else {
                                        newWeights.push(kHuber / r);
                                    }
                                }
                                weights = newWeights;

                                // Check convergence
                                if (iter > 0) {
                                    var prev = iterations[iter - 1];
                                    var diff = Math.abs(fit.b0 - prev.b0) + Math.abs(fit.b1 - prev.b1);
                                    if (diff < 1e-6) break;
                                }
                            }
                        }

                        runIRLS();

                        function draw() {
                            viz.clear();
                            viz.drawGrid(2);
                            viz.drawAxes();

                            var step = Math.min(currentStep, iterations.length - 1);
                            var iter = iterations[step];

                            // Draw data points sized by weight
                            for (var i = 0; i < n; i++) {
                                var w = iter.weights[i];
                                var r = 2 + 5 * w;
                                var color = w > 0.8 ? viz.colors.blue : (w > 0.3 ? viz.colors.yellow : viz.colors.red);
                                viz.drawPoint(data[i].x, data[i].y, color, null, r);
                            }

                            // Draw current fit line
                            viz.drawFunction(function(x) { return iter.b0 + iter.b1 * x; }, 0, 16, viz.colors.teal, 2.5);

                            // Draw OLS line for comparison (iteration 0)
                            var ols = iterations[0];
                            viz.drawFunction(function(x) { return ols.b0 + ols.b1 * x; }, 0, 16, viz.colors.orange + '66', 1.5, 200);

                            // Draw residual segments
                            for (var j = 0; j < n; j++) {
                                var yHat = iter.b0 + iter.b1 * data[j].x;
                                var alpha = iter.weights[j] > 0.5 ? '44' : '22';
                                viz.drawSegment(data[j].x, data[j].y, data[j].x, yHat, viz.colors.red + alpha, 1, true);
                            }

                            // Info text
                            viz.screenText('Iteration: ' + step, 150, 15, viz.colors.white, 13, 'left');
                            viz.screenText('y = ' + iter.b0.toFixed(2) + ' + ' + iter.b1.toFixed(2) + 'x', 150, 35, viz.colors.teal, 12, 'left');
                            viz.screenText('OLS: y = ' + ols.b0.toFixed(2) + ' + ' + ols.b1.toFixed(2) + 'x', 400, 15, viz.colors.orange, 11, 'left');

                            // Weight legend
                            viz.screenText('Point color/size = weight', 400, 35, viz.colors.text, 10, 'left');
                            viz.drawPoint(15.5, 12.5, viz.colors.blue, 'w > 0.8', 5);
                            viz.drawPoint(15.5, 11.5, viz.colors.yellow, 'w = 0.3-0.8', 4);
                            viz.drawPoint(15.5, 10.5, viz.colors.red, 'w < 0.3', 3);

                            viz.screenText('x', 580, 390, viz.colors.text, 12, 'center');
                            viz.screenText('y', 15, 15, viz.colors.text, 12, 'center');
                        }

                        draw();

                        VizEngine.createButton(controls, 'Step Forward', function() {
                            if (currentStep < iterations.length - 1) {
                                currentStep++;
                                draw();
                            }
                        });

                        VizEngine.createButton(controls, 'Step Back', function() {
                            if (currentStep > 0) {
                                currentStep--;
                                draw();
                            }
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            currentStep = 0;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Run to Convergence', function() {
                            currentStep = iterations.length - 1;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that each IRLS iteration decreases (or maintains) the M-estimation objective \\(\\sum_{i=1}^n \\rho(r_i)\\) when \\(\\rho\\) is convex. (This establishes monotone convergence.)',
                    hint: 'Show that the WLS objective at the new \\(\\beta^{(t+1)}\\) majorizes the \\(\\rho\\)-objective at \\(\\beta^{(t)}\\), and that minimizing the majorizer cannot increase the original objective.',
                    solution: 'For convex \\(\\rho\\), define \\(Q(\\beta \\mid \\beta^{(t)}) = \\sum_{i=1}^n w(r_i^{(t)}) (y_i - x_i^\\top \\beta)^2 / (2\\hat{\\sigma}^2)\\), where \\(w(r) = \\psi(r)/r\\). We claim \\(Q(\\beta \\mid \\beta^{(t)})\\) majorizes \\(\\sum \\rho(r_i(\\beta))\\) at \\(\\beta^{(t)}\\). For convex \\(\\rho\\) with \\(\\rho(0) = 0\\), the function \\(\\rho(r)/r^2\\) is non-increasing for \\(r > 0\\) (a standard property of convex functions with \\(\\rho\'(0) = 0\\)). This means \\(\\rho(s) \\le \\rho(r) \\cdot s^2/r^2 = w(r) \\cdot s^2 / 2\\) when evaluated appropriately (after careful accounting for the scale). At the tangent point \\(\\beta = \\beta^{(t)}\\), equality holds. Since \\(\\hat{\\beta}^{(t+1)}\\) minimizes \\(Q(\\beta \\mid \\beta^{(t)})\\), we have \\(Q(\\hat{\\beta}^{(t+1)} \\mid \\beta^{(t)}) \\le Q(\\hat{\\beta}^{(t)} \\mid \\beta^{(t)})\\). By the majorization property, \\(\\sum \\rho(r_i^{(t+1)}) \\le Q(\\hat{\\beta}^{(t+1)} \\mid \\beta^{(t)}) \\le Q(\\hat{\\beta}^{(t)} \\mid \\beta^{(t)}) = \\sum \\rho(r_i^{(t)})\\). Hence the objective is monotonically non-increasing.'
                },
                {
                    question: 'Why is the MAD (median absolute deviation) preferred over the standard deviation as a scale estimate in robust regression? Compute the MAD for the residuals \\(\\{-1.2, 0.3, 0.5, -0.8, 0.1, 15.3, -0.4, 0.7\\}\\).',
                    hint: 'The standard deviation has a breakdown point of 0; a single outlier can make it arbitrarily large.',
                    solution: 'The MAD is preferred because it has a breakdown point of 50%, meaning up to half the data can be corrupted without affecting the scale estimate. The standard deviation, being based on squared deviations, is extremely sensitive to outliers (breakdown point 0%). For the given residuals, first compute the median: sorting gives \\(\\{-1.2, -0.8, -0.4, 0.1, 0.3, 0.5, 0.7, 15.3\\}\\), so the median is \\((0.1 + 0.3)/2 = 0.2\\). The absolute deviations from the median are \\(\\{1.4, 0.1, 0.3, 1.0, 0.1, 15.1, 0.6, 0.5\\}\\). Sorting: \\(\\{0.1, 0.1, 0.3, 0.5, 0.6, 1.0, 1.4, 15.1\\}\\). The median of these is \\((0.5 + 0.6)/2 = 0.55\\). The MAD scale estimate is \\(0.55 \\times 1.4826 = 0.815\\). By contrast, the standard deviation of the original residuals is about 5.4, completely dominated by the outlier 15.3.'
                },
                {
                    question: 'In the IRLS algorithm for Tukey bisquare M-estimation, explain what happens if all initial residuals are larger than \\(c\\) (the tuning constant). How does the choice of starting values mitigate this issue?',
                    hint: 'If all weights are zero, the WLS system becomes degenerate.',
                    solution: 'If all standardized residuals \\(|r_i^{(0)}| > c\\), then all Tukey bisquare weights are \\(w_i^{(0)} = 0\\), and the WLS system \\(X^\\top W^{(0)} X \\hat{\\beta}^{(1)} = X^\\top W^{(0)} Y\\) becomes \\(0 = 0\\), which is degenerate (the coefficient matrix is singular). The algorithm cannot proceed. This pathological situation arises if the starting estimate is very far from the true relationship, making all residuals appear as outliers. To prevent this: (1) Start from the OLS estimate, which, unless the data is extremely contaminated (>50%), will place most observations within the threshold. (2) Use a high-breakdown starting estimator like the Least Median of Squares (LMS) or Least Trimmed Squares (LTS), which can handle up to 50% contamination. (3) Alternatively, begin with a larger tuning constant \\(c\\) (less aggressive rejection) and gradually decrease it. This graduated approach is sometimes called "warm starting" the IRLS.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Median and Quantile Regression
        // ============================================================
        {
            id: 'ch03-sec05',
            title: 'Median and Quantile Regression',
            content: `
                <h2>Median and Quantile Regression</h2>

                <div class="env-block intuition">
                    <div class="env-title">Regression Beyond the Mean</div>
                    <div class="env-body">
                        <p>OLS estimates the conditional mean \\(E[Y \\mid X]\\), and robust regression methods like M-estimation still target a "center" of the conditional distribution. But in many applications, we care about other parts of the distribution. What predicts the 10th percentile of birth weight? How do wages at the 90th percentile respond to education differently from wages at the 10th percentile? Quantile regression provides a complete picture of how covariates affect the entire conditional distribution.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.8 (Check Function and Quantile Regression)</div>
                    <div class="env-body">
                        <p>For \\(\\tau \\in (0, 1)\\), the <strong>check function</strong> (or pinball loss) is</p>
                        \\[\\rho_\\tau(u) = u(\\tau - \\mathbf{1}(u < 0)) = \\begin{cases} \\tau u & \\text{if } u \\ge 0 \\\\ (\\tau - 1)u & \\text{if } u < 0 \\end{cases}.\\]
                        <p>The <strong>quantile regression</strong> estimator at level \\(\\tau\\) is</p>
                        \\[\\hat{\\beta}(\\tau) = \\arg\\min_\\beta \\sum_{i=1}^n \\rho_\\tau(y_i - x_i^\\top \\beta).\\]
                        <p>When \\(\\tau = 0.5\\), \\(\\rho_{0.5}(u) = |u|/2\\), and quantile regression reduces to <strong>least absolute deviations</strong> (LAD), or <strong>median regression</strong>.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 3.6 (Median Regression as a Robust Estimator)</div>
                    <div class="env-body">
                        <p>The LAD estimator (median regression) has a breakdown point of approximately \\(1/(p+1)\\) for a model with \\(p\\) parameters. It is more robust than OLS to vertical outliers (outliers in \\(y\\)) because the absolute loss grows linearly, not quadratically, with the residual magnitude. The LAD estimator is consistent and asymptotically normal:</p>
                        \\[\\sqrt{n}(\\hat{\\beta}_{\\text{LAD}} - \\beta) \\xrightarrow{d} N\\left(0, \\frac{1}{4f_\\varepsilon(0)^2}\\left(\\frac{X^\\top X}{n}\\right)^{-1}\\right),\\]
                        <p>where \\(f_\\varepsilon(0)\\) is the density of the error distribution evaluated at zero.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 3.4 (LAD vs OLS Efficiency)</div>
                    <div class="env-body">
                        <p>At the normal distribution, \\(f_\\varepsilon(0) = 1/\\sqrt{2\\pi}\\), so the asymptotic variance of LAD is \\(\\pi/(2n) \\cdot (X^\\top X/n)^{-1}\\), compared to \\(1/n \\cdot (X^\\top X/n)^{-1}\\) for OLS. The ARE of LAD relative to OLS at the normal is \\(2/\\pi \\approx 63.7\\%\\). However, at heavier-tailed distributions (e.g., double exponential), LAD is more efficient than OLS.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 3.7 (Asymptotic Distribution of Quantile Regression)</div>
                    <div class="env-body">
                        <p>Under regularity conditions, the quantile regression estimator at level \\(\\tau\\) satisfies</p>
                        \\[\\sqrt{n}(\\hat{\\beta}(\\tau) - \\beta(\\tau)) \\xrightarrow{d} N\\left(0, \\frac{\\tau(1-\\tau)}{f_\\varepsilon(F_\\varepsilon^{-1}(\\tau))^2} \\left(\\frac{X^\\top X}{n}\\right)^{-1}\\right),\\]
                        <p>where \\(f_\\varepsilon\\) is the error density and \\(F_\\varepsilon^{-1}(\\tau)\\) is the \\(\\tau\\)-th quantile of the error distribution.</p>
                    </div>
                </div>

                <h3>Computation</h3>
                <p>Quantile regression can be formulated as a linear programming problem. Rewrite the objective as</p>
                \\[\\min_{\\beta, u^+, u^-} \\tau \\mathbf{1}^\\top u^+ + (1-\\tau) \\mathbf{1}^\\top u^-, \\quad \\text{subject to } Y = X\\beta + u^+ - u^-, \\; u^+, u^- \\ge 0.\\]
                <p>This can be solved by the simplex method or interior point methods, both available in standard software packages. The simplex method is particularly natural because the solution always interpolates through \\(p\\) data points (where \\(p\\) is the number of parameters), analogous to how OLS minimizes a smooth objective while quantile regression finds a vertex of a polyhedral feasible set.</p>

                <div class="env-block example">
                    <div class="env-title">Example 3.5 (Wage Equation Across Quantiles)</div>
                    <div class="env-body">
                        <p>Consider the Mincerian wage equation \\(\\log(\\text{wage}_i) = \\beta_0(\\tau) + \\beta_1(\\tau) \\cdot \\text{education}_i + \\beta_2(\\tau) \\cdot \\text{experience}_i + \\varepsilon_i(\\tau)\\). Running quantile regression at \\(\\tau = 0.10, 0.25, 0.50, 0.75, 0.90\\) reveals how the returns to education vary across the wage distribution. A common finding is that the education coefficient is larger at higher quantiles, suggesting that education has a greater effect on wages at the top of the distribution (a pattern consistent with increasing returns to ability at higher wage levels).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 3.9 (Interquantile Range Regression)</div>
                    <div class="env-body">
                        <p>The difference \\(\\hat{\\beta}(\\tau_2) - \\hat{\\beta}(\\tau_1)\\) for \\(\\tau_2 > \\tau_1\\) measures how covariates affect the spread of the conditional distribution. Testing \\(H_0: \\beta(\\tau_2) = \\beta(\\tau_1)\\) (no heterogeneous effects) is equivalent to testing for conditional heteroscedasticity or, more generally, location-scale shifts. This is the quantile regression analogue of comparing WLS to OLS.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that minimizing \\(\\sum_{i=1}^n |y_i - \\mu|\\) over \\(\\mu\\) gives the sample median. Then explain why replacing \\(|\\cdot|\\) with \\(\\rho_\\tau(\\cdot)\\) yields the \\(\\tau\\)-th sample quantile.',
                    hint: 'Compute the subdifferential of \\(\\sum |y_i - \\mu|\\) and set it to contain zero.',
                    solution: 'Consider \\(f(\\mu) = \\sum_{i=1}^n |y_i - \\mu|\\). The subderivative is \\(f\'(\\mu) = -\\sum_{i: y_i > \\mu} 1 + \\sum_{i: y_i < \\mu} 1 = -\\#\\{y_i > \\mu\\} + \\#\\{y_i < \\mu\\}\\). Setting this to zero (or including zero in the subdifferential) gives \\(\\#\\{y_i > \\mu\\} = \\#\\{y_i < \\mu\\}\\), i.e., \\(\\mu\\) is the median. For the check function \\(\\rho_\\tau\\), the subderivative of \\(g(\\mu) = \\sum \\rho_\\tau(y_i - \\mu)\\) is \\(g\'(\\mu) = -\\tau \\cdot \\#\\{y_i > \\mu\\} + (1-\\tau) \\cdot \\#\\{y_i < \\mu\\}\\). Setting to zero: \\(\\tau \\cdot \\#\\{y_i > \\mu\\} = (1-\\tau) \\cdot \\#\\{y_i < \\mu\\}\\), which gives \\(\\#\\{y_i < \\mu\\} / n = \\tau\\) (approximately). So \\(\\mu\\) is the \\(\\tau\\)-th quantile.'
                },
                {
                    question: 'Compare the robustness properties of OLS, LAD (median regression), and Huber M-estimation. For each estimator, state (a) its influence function behavior for large residuals, (b) its breakdown point, and (c) its asymptotic efficiency at the normal model.',
                    hint: 'Organize your answer as a comparison table with three rows and three columns.',
                    solution: 'Comparison: (a) Influence function: OLS has \\(\\psi(r) = r\\) (unbounded, influence grows linearly with residual), LAD has \\(\\psi(r) = \\text{sign}(r)\\) (bounded at \\(\\pm 1\\), constant influence regardless of outlier magnitude), Huber has \\(\\psi(r)\\) bounded at \\(\\pm k\\) (influence capped, but non-zero for all residuals). (b) Breakdown point: OLS = \\(1/n\\) (one outlier can break the estimate). LAD = approximately \\(1/(p+1)\\) for \\(p\\) parameters; for simple regression, this is roughly \\(1/3\\). Huber M-estimator = similar to LAD in simple formulations, but typically low without a high-breakdown starting point. (c) Asymptotic efficiency at normal: OLS = 100% (by definition, it is optimal at the normal). LAD = \\(2/\\pi \\approx 63.7\\%\\). Huber (\\(k=1.345\\)) = approximately 95%. Summary: OLS is fully efficient but fragile; LAD is robust but inefficient; Huber provides an excellent compromise.'
                }
            ]
        }
    ]
});
